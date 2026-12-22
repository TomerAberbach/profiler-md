# Sampling profile diff

Collected 1,494 → 1,914 samples (+420 samples, +28.1%) in a 3.93s → 11.22s recording.

| Category         |  Change | Delta |             % |       Samples |
| ---------------- | ------: | ----: | ------------: | ------------: |
| Native           |  +27.6% |  +410 | 99.6% → 99.2% | 1,488 → 1,898 |
| Standard library | +166.7% |   +10 |   0.4% → 0.8% |        6 → 16 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── … 1,494 → 1,914 samples (100.0%) rg::main::h48cdb4f451392473
    ├── 1,481 → 1,891 samples (99.1% → 98.8%) rg::search::search_path::h30d0ad200dee3479
    │   ├── 1,481 → 1,890 samples (99.1% → 98.7%) grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5
    │   │   └── 1,480 → 1,887 samples (99.1% → 98.6%) grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998
    │   │       ├── 1,096 → 1,326 samples (73.4% → 69.3%) grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1
    │   │       │   ├── 1,076 → 1,296 samples (72.0% → 67.7%) regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78
    │   │       │   │   └── 1,076 → 1,295 samples (72.0% → 67.7%) <regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd
    │   │       │   │       └── 1,075 → 1,290 samples (72.0% → 67.4%) regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e
    │   │       │   ├── 14 → 21 samples (0.9% → 1.1%) grep_searcher::lines::count::h9186b648ee19bfa0
    │   │       │   ├── 4 → 3 samples (0.3% → 0.2%) <grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::h31e645d2b7a53268
    │   │       │   │   └── … 0 → 1 sample (0.0% → 0.1%) std::io::Write::write_all::h530702751edf3f28
    │   │       │   └── 1 → 5 samples (0.1% → 0.3%) grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h94e7046187d85f2c
    │   │       ├── 237 → 305 samples (15.9%) grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92
    │   │       │   └── 237 → 304 samples (15.9%, self 16.8% → 17.0% globally) grep_searcher::lines::count::h9186b648ee19bfa0
    │   │       ├── 144 → 252 samples (9.6% → 13.2%, self 4.3% → 12.9%) grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945
    │   │       │   ├── 73 → 1 sample (4.9% → 0.1%) grep_searcher::line_buffer::LineBuffer::free_buffer::h0e4730bb974babaf
    │   │       │   ├── 4 → 0 samples (0.3% → 0.0%) grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085
    │   │       │   ├── 0 → 4 samples (0.0% → 0.2%) <encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c
    │   │       │   │   └── 0 → 3 samples (0.0% → 0.2%) std::sys::fs::wasi::File::read::h8232d76d60e44d8c
    │   │       │   ├── 3 → 0 samples (0.2% → 0.0%) grep_searcher::line_buffer::LineBuffer::buffer::h13fdc309364eef12
    │   │       │   └── 0 → 1 sample (0.0% → 0.1%) grep_searcher::line_buffer::LineBuffer::roll::h1febcc8e30111384
    │   │       └── 0 → 2 samples (0.0% → 0.1%) grep_searcher::line_buffer::LineBuffer::consume::hc9a233e0612896bb
    │   └── 0 → 1 sample (0.0% → 0.1%) core::ptr::drop_in_place<grep_printer::standard::StandardSink<&&grep_regex::matcher::RegexMatcher,termcolor::Buffer>>::hbf053ffc776565c8
    ├── 5 → 12 samples (0.3% → 0.6%) <core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11
    │   ├── … 4 → 9 samples (0.3% → 0.5%) <std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d
    │   └── … 0 → 2 samples (0.0% → 0.1%) __rustc[de2ca18b4c54d5b8]::__rust_dealloc
    └── … 7 → 9 samples (0.5%) grep_regex::matcher::RegexMatcherBuilder::build_many::h3d5b56e2ae763b7c
        ├── … 6 → 9 samples (0.4% → 0.5%) regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4
        │   ├── … 4 → 8 samples (0.3% → 0.4%) regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f
        │   │   ├── … 1 → 5 samples (0.1% → 0.3%) regex_automata::nfa::thompson::compiler::Utf8Compiler::add::h086c42d494bc3b44
        │   │   │   └── 1 → 4 samples (0.1% → 0.2%) regex_automata::nfa::thompson::compiler::Utf8Compiler::compile_from::h3b9cb06d69b7c19a
        │   │   │       ├── 1 → 3 samples (0.1% → 0.2%) alloc::raw_vec::RawVec<T,A>::grow_one::h1919c1b59e650a69
        │   │   │       │   └── … 1 → 2 samples (0.1%) realloc
        │   │   │       └── 0 → 1 sample (0.0% → 0.1%) regex_automata::nfa::thompson::compiler::Utf8Compiler::compile::h3952af85861da3b4
        │   │   └── … 1 → 0 samples (0.1% → 0.0%) regex_automata::nfa::thompson::builder::Builder::add_range::ha0cf890db9ce3ddb
        │   └── 2 → 1 sample (0.1%) regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558
        │       └── 2 → 0 samples (0.1% → 0.0%) regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6
        │           └── … 1 → 0 samples (0.1% → 0.0%) dlfree
        └── … 1 → 0 samples (0.1% → 0.0%) regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd
            └── … 1 → 0 samples (0.1% → 0.0%) malloc
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |       Samples | Function                                                                                                                                   | Location    |
| ------: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
|  +20.0% |  +215 | 72.0% → 67.4% | 1,075 → 1,290 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e`                                                                              | `<unknown>` |
| +284.4% |  +182 |  4.3% → 12.9% |      64 → 246 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945`                                                                          | `<unknown>` |
|  +29.5% |   +74 | 16.8% → 17.0% |     251 → 325 | `grep_searcher::lines::count::h9186b648ee19bfa0`                                                                                           | `<unknown>` |
| +125.0% |    +5 |   0.3% → 0.5% |         4 → 9 | `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d`                                         | `<unknown>` |
| +500.0% |    +5 |   0.1% → 0.3% |         1 → 6 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc`                                                                                                | `<unknown>` |
| +400.0% |    +4 |   0.1% → 0.3% |         1 → 5 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd`                       | `<unknown>` |
| +400.0% |    +4 |   0.1% → 0.3% |         1 → 5 | `grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h94e7046187d85f2c`                                                       | `<unknown>` |
|     new |    +3 |   0.0% → 0.2% |         0 → 3 | `std::sys::fs::wasi::File::read::h8232d76d60e44d8c`                                                                                        | `<unknown>` |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `grep_searcher::line_buffer::LineBuffer::consume::hc9a233e0612896bb`                                                                       | `<unknown>` |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `realloc`                                                                                                                                  | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c`                                                       | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `alloc::raw_vec::RawVec<T,A>::grow_one::h1919c1b59e650a69`                                                                                 | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `core::ptr::drop_in_place<grep_printer::standard::StandardSink<&&grep_regex::matcher::RegexMatcher,termcolor::Buffer>>::hbf053ffc776565c8` | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `grep_searcher::line_buffer::LineBuffer::roll::h1febcc8e30111384`                                                                          | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5`                                                                        | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92`                                                                        | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78`                                                                       | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558`                                                                | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `regex_automata::nfa::thompson::compiler::Utf8Compiler::add::h086c42d494bc3b44`                                                            | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `regex_automata::nfa::thompson::compiler::Utf8Compiler::compile::h3952af85861da3b4`                                                        | `<unknown>` |

##### Native

|  Change | Delta |             % |       Samples | Function                                                                                                             | Location    |
| ------: | ----: | ------------: | ------------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +20.0% |  +215 | 72.0% → 67.4% | 1,075 → 1,290 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e`                                                        | `<unknown>` |
| +284.4% |  +182 |  4.3% → 12.9% |      64 → 246 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945`                                                    | `<unknown>` |
|  +29.5% |   +74 | 16.8% → 17.0% |     251 → 325 | `grep_searcher::lines::count::h9186b648ee19bfa0`                                                                     | `<unknown>` |
| +500.0% |    +5 |   0.1% → 0.3% |         1 → 6 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc`                                                                          | `<unknown>` |
| +400.0% |    +4 |   0.1% → 0.3% |         1 → 5 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |
| +400.0% |    +4 |   0.1% → 0.3% |         1 → 5 | `grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h94e7046187d85f2c`                                 | `<unknown>` |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `grep_searcher::line_buffer::LineBuffer::consume::hc9a233e0612896bb`                                                 | `<unknown>` |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `realloc`                                                                                                            | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c`                                 | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `grep_searcher::line_buffer::LineBuffer::roll::h1febcc8e30111384`                                                    | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5`                                                  | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92`                                                  | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78`                                                 | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558`                                          | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `regex_automata::nfa::thompson::compiler::Utf8Compiler::add::h086c42d494bc3b44`                                      | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `regex_automata::nfa::thompson::compiler::Utf8Compiler::compile::h3952af85861da3b4`                                  | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `strlen`                                                                                                             | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                                               | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
|  -98.6% |   -72 | 4.9% → 0.1% |  73 → 1 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h0e4730bb974babaf`                               | `<unknown>` |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `grep_searcher::line_buffer::LineBuffer::buffer::h13fdc309364eef12`                                    | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085`                           | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::h31e645d2b7a53268` | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `dlfree`                                                                                               | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `malloc`                                                                                               | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `regex_automata::nfa::thompson::builder::Builder::add_range::ha0cf890db9ce3ddb`                        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6`                                    | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd`                                            | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `std::path::Path::_strip_prefix::h008f5fce2b1085d6`                                                    | `<unknown>` |

##### Native

|  Change | Delta |           % | Samples | Function                                                                                               | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
|  -98.6% |   -72 | 4.9% → 0.1% |  73 → 1 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h0e4730bb974babaf`                               | `<unknown>` |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `grep_searcher::line_buffer::LineBuffer::buffer::h13fdc309364eef12`                                    | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085`                           | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::h31e645d2b7a53268` | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `dlfree`                                                                                               | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `malloc`                                                                                               | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `regex_automata::nfa::thompson::builder::Builder::add_range::ha0cf890db9ce3ddb`                        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6`                                    | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd`                                            | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller                                                                                                               | Location    |
| -----: | ----: | -----: | ------------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| +20.0% |  +215 | 100.0% | 1,075 → 1,290 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` (`<unknown>`)

|  Change | Delta |      % |  Samples | Caller                                                                     | Location    |
| ------: | ----: | -----: | -------: | -------------------------------------------------------------------------- | ----------- |
| +284.4% |  +182 | 100.0% | 64 → 246 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `grep_searcher::lines::count::h9186b648ee19bfa0` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                                                                       | Location    |
| -----: | ----: | ------------: | --------: | ---------------------------------------------------------------------------- | ----------- |
| +28.3% |   +67 | 94.4% → 93.5% | 237 → 304 | `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92`          | `<unknown>` |
| +50.0% |    +7 |   5.6% → 6.5% |   14 → 21 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |

##### `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                  | Location    |
| ------: | ----: | -----: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| +125.0% |    +5 | 100.0% |   4 → 9 | `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce` | `<unknown>` |

##### `__rustc[de2ca18b4c54d5b8]::__rust_dealloc` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                                    | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------- | ----------- |
|     new |    +3 |   0.0% → 50.0% |   0 → 3 | `std::sys::fs::metadata::hdcd8f9e8b2f2c00f`                               | `<unknown>` |
|     new |    +1 |   0.0% → 16.7% |   0 → 1 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` | `<unknown>` |
| +100.0% |    +1 | 100.0% → 33.3% |   1 → 2 | `std::sys::fs::wasi::File::open::h8a7338de04990a87`                       | `<unknown>` |

##### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                               | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------------------------------------- | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h94e7046187d85f2c` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                       | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |

##### `std::sys::fs::wasi::File::read::h8232d76d60e44d8c` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------ | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::consume::hc9a233e0612896bb` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `realloc` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                     | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `__rustc[de2ca18b4c54d5b8]::__rdl_realloc` | `<unknown>` |

##### `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                            | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` | `<unknown>` |

##### `alloc::raw_vec::RawVec<T,A>::grow_one::h1919c1b59e650a69` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                   | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `regex_automata::nfa::thompson::compiler::Utf8Compiler::compile_from::h3b9cb06d69b7c19a` | `<unknown>` |

##### `core::ptr::drop_in_place<grep_printer::standard::StandardSink<&&grep_regex::matcher::RegexMatcher,termcolor::Buffer>>::hbf053ffc776565c8` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `rg::search::search_path::h30d0ad200dee3479` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::roll::h1febcc8e30111384` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                            | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` | `<unknown>` |

##### `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `rg::search::search_path::h30d0ad200dee3479` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |

##### `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` | `<unknown>` |

##### `regex_automata::nfa::thompson::compiler::Utf8Compiler::add::h086c42d494bc3b44` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` | `<unknown>` |

##### `regex_automata::nfa::thompson::compiler::Utf8Compiler::compile::h3952af85861da3b4` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                   | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `regex_automata::nfa::thompson::compiler::Utf8Compiler::compile_from::h3b9cb06d69b7c19a` | `<unknown>` |

##### `strlen` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `__wasilibc_find_relpath_alloc` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::free_buffer::h0e4730bb974babaf` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                            | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------- | ----------- |
| -98.6% |   -72 | 100.0% |  73 → 1 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::buffer::h13fdc309364eef12` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                                     | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------------------------- | ----------- |
| removed |    -3 |   60.0% → 0.0% |   3 → 0 | `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672`          | `<unknown>` |
|  -50.0% |    -1 | 40.0% → 100.0% |   2 → 1 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                            | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672` | `<unknown>` |

##### `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::h31e645d2b7a53268` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |

##### `dlfree` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller    | Location    |
| ------: | ----: | ------------: | ------: | --------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `realloc` | `<unknown>` |

##### `malloc` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__rustc[de2ca18b4c54d5b8]::__rdl_alloc` | `<unknown>` |

##### `regex_automata::nfa::thompson::builder::Builder::add_range::ha0cf890db9ce3ddb` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` | `<unknown>` |

##### `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558` | `<unknown>` |

##### `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` | `<unknown>` |

##### `std::path::Path::_strip_prefix::h008f5fce2b1085d6` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                      | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ignore::dir::Ignore::matched_dir_entry::h255b5e781f647e14` | `<unknown>` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |       Samples | Function                                                                                                                | Location    |
| ------: | ----: | ------------: | ------------: | ----------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +28.1% |  +420 |        100.0% | 1,494 → 1,914 | `__main_void`                                                                                                           | `<unknown>` |
|  +28.1% |  +420 |        100.0% | 1,494 → 1,914 | `_start`                                                                                                                | `<unknown>` |
|  +28.1% |  +420 |        100.0% | 1,494 → 1,914 | `rg::main::h48cdb4f451392473`                                                                                           | `<unknown>` |
|  +28.1% |  +420 |        100.0% | 1,494 → 1,914 | `std::rt::lang_start::{{closure}}::h41bc00d8d2fff90c`                                                                   | `<unknown>` |
|  +28.1% |  +420 |        100.0% | 1,494 → 1,914 | `std::rt::lang_start_internal::h472f826eb9e04ba3`                                                                       | `<unknown>` |
|  +28.1% |  +420 |        100.0% | 1,494 → 1,914 | `std::sys::backtrace::__rust_begin_short_backtrace::h2ed9349bc2d884c3`                                                  | `<unknown>` |
|  +27.7% |  +410 | 99.1% → 98.8% | 1,481 → 1,891 | `rg::search::search_path::h30d0ad200dee3479`                                                                            | `<unknown>` |
|  +27.6% |  +409 | 99.1% → 98.7% | 1,481 → 1,890 | `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5`                                                     | `<unknown>` |
|  +27.5% |  +407 | 99.1% → 98.6% | 1,480 → 1,887 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998`                                              | `<unknown>` |
|  +21.0% |  +230 | 73.4% → 69.3% | 1,096 → 1,326 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1`                                            | `<unknown>` |
|  +20.4% |  +220 | 72.0% → 67.7% | 1,076 → 1,296 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78`                                                    | `<unknown>` |
|  +20.4% |  +219 | 72.0% → 67.7% | 1,076 → 1,295 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd`    | `<unknown>` |
|  +20.0% |  +215 | 72.0% → 67.4% | 1,075 → 1,290 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e`                                                           | `<unknown>` |
|  +75.0% |  +108 |  9.6% → 13.2% |     144 → 252 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945`                                                       | `<unknown>` |
|  +29.5% |   +74 | 16.8% → 17.0% |     251 → 325 | `grep_searcher::lines::count::h9186b648ee19bfa0`                                                                        | `<unknown>` |
|  +28.7% |   +68 |         15.9% |     237 → 305 | `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92`                                                     | `<unknown>` |
| +140.0% |    +7 |   0.3% → 0.6% |        5 → 12 | `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11` | `<unknown>` |
| +150.0% |    +6 |   0.3% → 0.5% |        4 → 10 | `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec`                                | `<unknown>` |
| +125.0% |    +5 |   0.3% → 0.5% |         4 → 9 | `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce`                                 | `<unknown>` |
| +125.0% |    +5 |   0.3% → 0.5% |         4 → 9 | `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d`                      | `<unknown>` |

##### Native

|  Change | Delta |             % |       Samples | Function                                                                                                             | Location    |
| ------: | ----: | ------------: | ------------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +28.1% |  +420 |        100.0% | 1,494 → 1,914 | `__main_void`                                                                                                        | `<unknown>` |
|  +28.1% |  +420 |        100.0% | 1,494 → 1,914 | `_start`                                                                                                             | `<unknown>` |
|  +28.1% |  +420 |        100.0% | 1,494 → 1,914 | `rg::main::h48cdb4f451392473`                                                                                        | `<unknown>` |
|  +27.7% |  +410 | 99.1% → 98.8% | 1,481 → 1,891 | `rg::search::search_path::h30d0ad200dee3479`                                                                         | `<unknown>` |
|  +27.6% |  +409 | 99.1% → 98.7% | 1,481 → 1,890 | `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5`                                                  | `<unknown>` |
|  +27.5% |  +407 | 99.1% → 98.6% | 1,480 → 1,887 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998`                                           | `<unknown>` |
|  +21.0% |  +230 | 73.4% → 69.3% | 1,096 → 1,326 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1`                                         | `<unknown>` |
|  +20.4% |  +220 | 72.0% → 67.7% | 1,076 → 1,296 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78`                                                 | `<unknown>` |
|  +20.4% |  +219 | 72.0% → 67.7% | 1,076 → 1,295 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |
|  +20.0% |  +215 | 72.0% → 67.4% | 1,075 → 1,290 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e`                                                        | `<unknown>` |
|  +75.0% |  +108 |  9.6% → 13.2% |     144 → 252 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945`                                                    | `<unknown>` |
|  +29.5% |   +74 | 16.8% → 17.0% |     251 → 325 | `grep_searcher::lines::count::h9186b648ee19bfa0`                                                                     | `<unknown>` |
|  +28.7% |   +68 |         15.9% |     237 → 305 | `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92`                                                  | `<unknown>` |
| +150.0% |    +6 |   0.3% → 0.5% |        4 → 10 | `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec`                             | `<unknown>` |
| +500.0% |    +5 |   0.1% → 0.3% |         1 → 6 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc`                                                                          | `<unknown>` |
|     new |    +4 |   0.0% → 0.2% |         0 → 4 | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c`                                 | `<unknown>` |
| +400.0% |    +4 |   0.1% → 0.3% |         1 → 5 | `grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h94e7046187d85f2c`                                 | `<unknown>` |
| +100.0% |    +4 |   0.3% → 0.4% |         4 → 8 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f`                                            | `<unknown>` |
| +100.0% |    +4 |   0.3% → 0.4% |         4 → 8 | `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df`                                        | `<unknown>` |
| +100.0% |    +4 |   0.3% → 0.4% |         4 → 8 | `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79`                                     | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                                               | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
|  -98.6% |   -72 | 4.9% → 0.1% |  73 → 1 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h0e4730bb974babaf`                               | `<unknown>` |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `grep_searcher::line_buffer::LineBuffer::buffer::h13fdc309364eef12`                                    | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085`                           | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6`                                    | `<unknown>` |
|  -25.0% |    -1 | 0.3% → 0.2% |   4 → 3 | `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::h31e645d2b7a53268` | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `alloc::raw_vec::RawVec<T,A>::grow_one::h3650b60bef38754f`                                             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `dlfree`                                                                                               | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `grep_regex::config::ConfiguredHIR::non_matching_bytes::h428c42950c89243c`                             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `grep_regex::non_matching::remove_matching_bytes::h466c403f2dec8f64`                                   | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ignore::dir::Ignore::matched_dir_entry::h255b5e781f647e14`                                            | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ignore::walk::Walk::skip_entry::ha89dda192b745166`                                                    | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `regex_automata::nfa::thompson::builder::Builder::add_range::ha0cf890db9ce3ddb`                        | `<unknown>` |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558`                            | `<unknown>` |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd`                                            | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `std::path::Path::_strip_prefix::h008f5fce2b1085d6`                                                    | `<unknown>` |

##### Native

|  Change | Delta |           % | Samples | Function                                                                                               | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
|  -98.6% |   -72 | 4.9% → 0.1% |  73 → 1 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h0e4730bb974babaf`                               | `<unknown>` |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `grep_searcher::line_buffer::LineBuffer::buffer::h13fdc309364eef12`                                    | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085`                           | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6`                                    | `<unknown>` |
|  -25.0% |    -1 | 0.3% → 0.2% |   4 → 3 | `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::h31e645d2b7a53268` | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `dlfree`                                                                                               | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `grep_regex::config::ConfiguredHIR::non_matching_bytes::h428c42950c89243c`                             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `grep_regex::non_matching::remove_matching_bytes::h466c403f2dec8f64`                                   | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ignore::dir::Ignore::matched_dir_entry::h255b5e781f647e14`                                            | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ignore::walk::Walk::skip_entry::ha89dda192b745166`                                                    | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `regex_automata::nfa::thompson::builder::Builder::add_range::ha0cf890db9ce3ddb`                        | `<unknown>` |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558`                            | `<unknown>` |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd`                                            | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `__main_void` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller   | Location    |
| -----: | ----: | -----: | ------------: | -------- | ----------- |
| +28.1% |  +420 | 100.0% | 1,494 → 1,914 | `_start` | `<unknown>` |

##### `rg::main::h48cdb4f451392473` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller                                                                 | Location    |
| -----: | ----: | -----: | ------------: | ---------------------------------------------------------------------- | ----------- |
| +28.1% |  +420 | 100.0% | 1,494 → 1,914 | `std::sys::backtrace::__rust_begin_short_backtrace::h2ed9349bc2d884c3` | `<unknown>` |

##### `std::rt::lang_start::{{closure}}::h41bc00d8d2fff90c` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller                                            | Location    |
| -----: | ----: | -----: | ------------: | ------------------------------------------------- | ----------- |
| +28.1% |  +420 | 100.0% | 1,494 → 1,914 | `std::rt::lang_start_internal::h472f826eb9e04ba3` | `<unknown>` |

##### `std::rt::lang_start_internal::h472f826eb9e04ba3` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller        | Location    |
| -----: | ----: | -----: | ------------: | ------------- | ----------- |
| +28.1% |  +420 | 100.0% | 1,494 → 1,914 | `__main_void` | `<unknown>` |

##### `std::sys::backtrace::__rust_begin_short_backtrace::h2ed9349bc2d884c3` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller                                                | Location    |
| -----: | ----: | -----: | ------------: | ----------------------------------------------------- | ----------- |
| +28.1% |  +420 | 100.0% | 1,494 → 1,914 | `std::rt::lang_start::{{closure}}::h41bc00d8d2fff90c` | `<unknown>` |

##### `rg::search::search_path::h30d0ad200dee3479` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller                        | Location    |
| -----: | ----: | -----: | ------------: | ----------------------------- | ----------- |
| +27.7% |  +410 | 100.0% | 1,481 → 1,891 | `rg::main::h48cdb4f451392473` | `<unknown>` |

##### `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller                                       | Location    |
| -----: | ----: | -----: | ------------: | -------------------------------------------- | ----------- |
| +27.6% |  +409 | 100.0% | 1,481 → 1,890 | `rg::search::search_path::h30d0ad200dee3479` | `<unknown>` |

##### `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller                                                              | Location    |
| -----: | ----: | -----: | ------------: | ------------------------------------------------------------------- | ----------- |
| +27.5% |  +407 | 100.0% | 1,480 → 1,887 | `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller                                                                     | Location    |
| -----: | ----: | -----: | ------------: | -------------------------------------------------------------------------- | ----------- |
| +21.0% |  +230 | 100.0% | 1,096 → 1,326 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller                                                                       | Location    |
| -----: | ----: | -----: | ------------: | ---------------------------------------------------------------------------- | ----------- |
| +20.4% |  +220 | 100.0% | 1,076 → 1,296 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |

##### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller                                                               | Location    |
| -----: | ----: | -----: | ------------: | -------------------------------------------------------------------- | ----------- |
| +20.4% |  +219 | 100.0% | 1,076 → 1,295 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` | `<unknown>` |

##### `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller                                                                                                               | Location    |
| -----: | ----: | -----: | ------------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| +20.0% |  +215 | 100.0% | 1,075 → 1,290 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                                                                     | Location    |
| -----: | ----: | -----: | --------: | -------------------------------------------------------------------------- | ----------- |
| +75.0% |  +108 | 100.0% | 144 → 252 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `grep_searcher::lines::count::h9186b648ee19bfa0` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                                                                       | Location    |
| -----: | ----: | ------------: | --------: | ---------------------------------------------------------------------------- | ----------- |
| +28.3% |   +67 | 94.4% → 93.5% | 237 → 304 | `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92`          | `<unknown>` |
| +50.0% |    +7 |   5.6% → 6.5% |   14 → 21 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                                                                     | Location    |
| -----: | ----: | -----: | --------: | -------------------------------------------------------------------------- | ----------- |
| +28.7% |   +68 | 100.0% | 237 → 305 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                        | Location    |
| ------: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +140.0% |    +7 | 100.0% |  5 → 12 | `rg::main::h48cdb4f451392473` | `<unknown>` |

##### `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                                                  | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------------------------------- | ----------- |
| +150.0% |    +6 | 100.0% |  4 → 10 | `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11` | `<unknown>` |

##### `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                   | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------- | ----------- |
| +125.0% |    +5 | 100.0% |   4 → 9 | `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec` | `<unknown>` |

##### `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                  | Location    |
| ------: | ----: | -----: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| +125.0% |    +5 | 100.0% |   4 → 9 | `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce` | `<unknown>` |

##### `__rustc[de2ca18b4c54d5b8]::__rust_dealloc` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                                    | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------- | ----------- |
|     new |    +3 |   0.0% → 50.0% |   0 → 3 | `std::sys::fs::metadata::hdcd8f9e8b2f2c00f`                               | `<unknown>` |
|     new |    +1 |   0.0% → 16.7% |   0 → 1 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` | `<unknown>` |
| +100.0% |    +1 | 100.0% → 33.3% |   1 → 2 | `std::sys::fs::wasi::File::open::h8a7338de04990a87`                       | `<unknown>` |

##### `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                            | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------- | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h94e7046187d85f2c` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                       | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |

##### `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                           | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------------------------------------------------- | ----------- |
| +100.0% |    +4 | 100.0% |   4 → 8 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f`        | `<unknown>` |
| +100.0% |    +4 | 100.0% |   4 → 8 | `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df`    | `<unknown>` |
| +100.0% |    +4 | 100.0% |   4 → 8 | `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` | `<unknown>` |

##### `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                                     | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------------------------- | ----------- |
| +100.0% |    +4 | 100.0% |   4 → 8 | `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` | `<unknown>` |

##### `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                    | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------------- | ----------- |
| +100.0% |    +4 | 100.0% |   4 → 8 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::free_buffer::h0e4730bb974babaf` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                            | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------- | ----------- |
| -98.6% |   -72 | 100.0% |  73 → 1 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::buffer::h13fdc309364eef12` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                                     | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------------------------- | ----------- |
| removed |    -3 |   60.0% → 0.0% |   3 → 0 | `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672`          | `<unknown>` |
|  -50.0% |    -1 | 40.0% → 100.0% |   2 → 1 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                            | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672` | `<unknown>` |

##### `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558` | `<unknown>` |

##### `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::h31e645d2b7a53268` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| -25.0% |    -1 | 100.0% |   4 → 3 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |

##### `alloc::raw_vec::RawVec<T,A>::grow_one::h3650b60bef38754f` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                              | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6` | `<unknown>` |

##### `dlfree` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller    | Location    |
| ------: | ----: | ------------: | ------: | --------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `realloc` | `<unknown>` |

##### `grep_regex::config::ConfiguredHIR::non_matching_bytes::h428c42950c89243c` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` | `<unknown>` |

##### `grep_regex::non_matching::remove_matching_bytes::h466c403f2dec8f64` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `grep_regex::config::ConfiguredHIR::non_matching_bytes::h428c42950c89243c` | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `grep_regex::non_matching::remove_matching_bytes::h466c403f2dec8f64`       | `<unknown>` |

##### `ignore::dir::Ignore::matched_dir_entry::h255b5e781f647e14` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                              | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ignore::walk::Walk::skip_entry::ha89dda192b745166` | `<unknown>` |

##### `ignore::walk::Walk::skip_entry::ha89dda192b745166` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                  | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h41ce0019185441c0` | `<unknown>` |

##### `regex_automata::nfa::thompson::builder::Builder::add_range::ha0cf890db9ce3ddb` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` | `<unknown>` |

##### `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                          | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------- | ----------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` | `<unknown>` |

##### `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                               | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `grep_regex::non_matching::remove_matching_bytes::h466c403f2dec8f64` | `<unknown>` |

##### `std::path::Path::_strip_prefix::h008f5fce2b1085d6` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                      | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ignore::dir::Ignore::matched_dir_entry::h255b5e781f647e14` | `<unknown>` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `__main_void` (`<unknown>`)

| Change | Delta |      % |       Samples | Callee                                            | Location    |
| -----: | ----: | -----: | ------------: | ------------------------------------------------- | ----------- |
| +28.1% |  +420 | 100.0% | 1,494 → 1,914 | `std::rt::lang_start_internal::h472f826eb9e04ba3` | `<unknown>` |

##### `_start` (`<unknown>`)

| Change | Delta |      % |       Samples | Callee        | Location    |
| -----: | ----: | -----: | ------------: | ------------- | ----------- |
| +28.1% |  +420 | 100.0% | 1,494 → 1,914 | `__main_void` | `<unknown>` |

##### `rg::main::h48cdb4f451392473` (`<unknown>`)

|  Change | Delta |             % |       Samples | Callee                                                                                                                  | Location    |
| ------: | ----: | ------------: | ------------: | ----------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +27.7% |  +410 | 99.1% → 98.8% | 1,481 → 1,891 | `rg::search::search_path::h30d0ad200dee3479`                                                                            | `<unknown>` |
| +140.0% |    +7 |   0.3% → 0.6% |        5 → 12 | `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11` | `<unknown>` |
|  +28.6% |    +2 |          0.5% |         7 → 9 | `rg::flags::hiargs::HiArgs::matcher::h4cd5cce1bf4e51ef`                                                                 | `<unknown>` |
| +100.0% |    +1 |          0.1% |         1 → 2 | `rg::flags::parse::parse::h38a2d29d25bdc6ca`                                                                            | `<unknown>` |

##### `std::rt::lang_start::{{closure}}::h41bc00d8d2fff90c` (`<unknown>`)

| Change | Delta |      % |       Samples | Callee                                                                 | Location    |
| -----: | ----: | -----: | ------------: | ---------------------------------------------------------------------- | ----------- |
| +28.1% |  +420 | 100.0% | 1,494 → 1,914 | `std::sys::backtrace::__rust_begin_short_backtrace::h2ed9349bc2d884c3` | `<unknown>` |

##### `std::rt::lang_start_internal::h472f826eb9e04ba3` (`<unknown>`)

| Change | Delta |      % |       Samples | Callee                                                | Location    |
| -----: | ----: | -----: | ------------: | ----------------------------------------------------- | ----------- |
| +28.1% |  +420 | 100.0% | 1,494 → 1,914 | `std::rt::lang_start::{{closure}}::h41bc00d8d2fff90c` | `<unknown>` |

##### `std::sys::backtrace::__rust_begin_short_backtrace::h2ed9349bc2d884c3` (`<unknown>`)

| Change | Delta |      % |       Samples | Callee                        | Location    |
| -----: | ----: | -----: | ------------: | ----------------------------- | ----------- |
| +28.1% |  +420 | 100.0% | 1,494 → 1,914 | `rg::main::h48cdb4f451392473` | `<unknown>` |

##### `rg::search::search_path::h30d0ad200dee3479` (`<unknown>`)

| Change | Delta |              % |       Samples | Callee                                                                                                                                     | Location    |
| -----: | ----: | -------------: | ------------: | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| +27.6% |  +409 | 100.0% → 99.9% | 1,481 → 1,890 | `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5`                                                                        | `<unknown>` |
|    new |    +1 |    0.0% → 0.1% |         0 → 1 | `core::ptr::drop_in_place<grep_printer::standard::StandardSink<&&grep_regex::matcher::RegexMatcher,termcolor::Buffer>>::hbf053ffc776565c8` | `<unknown>` |

##### `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` (`<unknown>`)

|  Change | Delta |             % |       Samples | Callee                                                                     | Location    |
| ------: | ----: | ------------: | ------------: | -------------------------------------------------------------------------- | ----------- |
|  +27.5% |  +407 | 99.9% → 99.8% | 1,480 → 1,887 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |
| +100.0% |    +1 |          0.1% |         1 → 2 | `std::fs::OpenOptions::_open::hbeb7d79a5eaf614f`                           | `<unknown>` |

##### `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` (`<unknown>`)

| Change | Delta |             % |       Samples | Callee                                                                       | Location    |
| -----: | ----: | ------------: | ------------: | ---------------------------------------------------------------------------- | ----------- |
| +21.0% |  +230 | 74.1% → 70.3% | 1,096 → 1,326 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |
| +75.0% |  +108 |  9.7% → 13.4% |     144 → 252 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945`            | `<unknown>` |
| +28.7% |   +68 | 16.0% → 16.2% |     237 → 305 | `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92`          | `<unknown>` |
|    new |    +2 |   0.0% → 0.1% |         0 → 2 | `grep_searcher::line_buffer::LineBuffer::consume::hc9a233e0612896bb`         | `<unknown>` |
| -50.0% |    -1 |          0.1% |         2 → 1 | `grep_searcher::line_buffer::LineBuffer::buffer::h13fdc309364eef12`          | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` (`<unknown>`)

|  Change | Delta |             % |       Samples | Callee                                                                                                 | Location    |
| ------: | ----: | ------------: | ------------: | ------------------------------------------------------------------------------------------------------ | ----------- |
|  +20.4% |  +220 | 98.2% → 97.7% | 1,076 → 1,296 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78`                                   | `<unknown>` |
|  +50.0% |    +7 |   1.3% → 1.6% |       14 → 21 | `grep_searcher::lines::count::h9186b648ee19bfa0`                                                       | `<unknown>` |
| +400.0% |    +4 |   0.1% → 0.4% |         1 → 5 | `grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h94e7046187d85f2c`                   | `<unknown>` |
|  -25.0% |    -1 |   0.4% → 0.2% |         4 → 3 | `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::h31e645d2b7a53268` | `<unknown>` |

##### `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` (`<unknown>`)

| Change | Delta |              % |       Samples | Callee                                                                                                               | Location    |
| -----: | ----: | -------------: | ------------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| +20.4% |  +219 | 100.0% → 99.9% | 1,076 → 1,295 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |

##### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` (`<unknown>`)

| Change | Delta |             % |       Samples | Callee                                                        | Location    |
| -----: | ----: | ------------: | ------------: | ------------------------------------------------------------- | ----------- |
| +20.0% |  +215 | 99.9% → 99.6% | 1,075 → 1,290 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                                               | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------ | ----------- |
|  -98.6% |   -72 | 50.7% → 0.4% |  73 → 1 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h0e4730bb974babaf`             | `<unknown>` |
|     new |    +4 |  0.0% → 1.6% |   0 → 4 | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c` | `<unknown>` |
| removed |    -4 |  2.8% → 0.0% |   4 → 0 | `grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085`         | `<unknown>` |
| removed |    -3 |  2.1% → 0.0% |   3 → 0 | `grep_searcher::line_buffer::LineBuffer::buffer::hdbb680d5371ba197`                  | `<unknown>` |
|     new |    +1 |  0.0% → 0.4% |   0 → 1 | `grep_searcher::line_buffer::LineBuffer::roll::h1febcc8e30111384`                    | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92` (`<unknown>`)

| Change | Delta |              % |   Samples | Callee                                           | Location    |
| -----: | ----: | -------------: | --------: | ------------------------------------------------ | ----------- |
| +28.3% |   +67 | 100.0% → 99.7% | 237 → 304 | `grep_searcher::lines::count::h9186b648ee19bfa0` | `<unknown>` |

##### `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------- | ----------- |
| +150.0% |    +6 | 80.0% → 83.3% |  4 → 10 | `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec` | `<unknown>` |
|     new |    +2 |  0.0% → 16.7% |   0 → 2 | `ignore::dir::Ignore::add_child_path::h6a713aee03bd741c`                                 | `<unknown>` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `ignore::walk::Walk::skip_entry::ha89dda192b745166`                                      | `<unknown>` |

##### `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                                                                  | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| +125.0% |    +5 | 100.0% → 90.0% |   4 → 9 | `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce` | `<unknown>` |
|     new |    +1 |   0.0% → 10.0% |   0 → 1 | `walkdir::IntoIter::handle_entry::hce73640b4e97d04d`                                    | `<unknown>` |

##### `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                                                                             | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------------- | ----------- |
| +125.0% |    +5 | 100.0% |   4 → 9 | `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d` | `<unknown>` |

##### `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                              | Location    |
| -----: | ----: | -----------: | ------: | --------------------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 75.0% |   0 → 3 | `std::sys::fs::wasi::File::read::h8232d76d60e44d8c` | `<unknown>` |

##### `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------- | ----------- |
| +100.0% |    +4 |        100.0% |   4 → 8 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f`        | `<unknown>` |
| +100.0% |    +4 |        100.0% |   4 → 8 | `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` | `<unknown>` |
| +400.0% |    +4 | 25.0% → 62.5% |   1 → 5 | `regex_automata::nfa::thompson::compiler::Utf8Compiler::add::h086c42d494bc3b44`  | `<unknown>` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc`                                      | `<unknown>` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `regex_automata::nfa::thompson::builder::Builder::add_range::ha0cf890db9ce3ddb`  | `<unknown>` |

##### `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                                                    | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------------- | ----------- |
| +100.0% |    +4 | 100.0% |   4 → 8 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` | `<unknown>` |

##### `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                                                    | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------------- | ----------- |
| +100.0% |    +4 | 100.0% |   4 → 8 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` | `<unknown>` |

##### `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                     | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `alloc::raw_vec::RawVec<T,A>::grow_one::h3650b60bef38754f` | `<unknown>` |

##### `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::h31e645d2b7a53268` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                                                               | Location    |
| -----: | ----: | -------------: | ------: | -------------------------------------------------------------------- | ----------- |
| +50.0% |    +1 | 50.0% → 100.0% |   2 → 3 | `grep_printer::standard::StandardImpl<M,W>::sink::hd1e2910ae1fcf41c` | `<unknown>` |

##### `alloc::raw_vec::RawVec<T,A>::grow_one::h3650b60bef38754f` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                           | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `alloc::raw_vec::finish_grow::h883a8d31765632bb` | `<unknown>` |

##### `grep_regex::config::ConfiguredHIR::non_matching_bytes::h428c42950c89243c` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                               | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `grep_regex::non_matching::remove_matching_bytes::h466c403f2dec8f64` | `<unknown>` |

##### `grep_regex::non_matching::remove_matching_bytes::h466c403f2dec8f64` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                               | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `grep_regex::non_matching::remove_matching_bytes::h466c403f2dec8f64` | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd`          | `<unknown>` |

##### `ignore::dir::Ignore::matched_dir_entry::h255b5e781f647e14` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                              | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `std::path::Path::_strip_prefix::h008f5fce2b1085d6` | `<unknown>` |

##### `ignore::walk::Walk::skip_entry::ha89dda192b745166` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                      | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ignore::dir::Ignore::matched_dir_entry::h255b5e781f647e14` | `<unknown>` |

##### `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                              | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6` | `<unknown>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `rg::main::h48cdb4f451392473` ← `std::sys::backtrace::__rust_begin_short_backtrace::h2ed9349bc2d884c3` ← `std::rt::lang_start::{{closure}}::h41bc00d8d2fff90c` ← `std::rt::lang_start_internal::h472f826eb9e04ba3` ← `__main_void` ← `_start`

|  Change | Delta |             % |       Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------: | ----: | ------------: | ------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +20.0% |  +215 | 72.0% → 67.4% | 1,075 → 1,290 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e` ← `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` ← `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| +284.4% |  +182 |  4.3% → 12.9% |      64 → 246 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  +28.3% |   +67 |         15.9% |     237 → 304 | `grep_searcher::lines::count::h9186b648ee19bfa0` ← `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  +50.0% |    +7 |   0.9% → 1.1% |       14 → 21 | `grep_searcher::lines::count::h9186b648ee19bfa0` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| +125.0% |    +5 |   0.3% → 0.5% |         4 → 9 | `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d` ← `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce` ← `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec` ← `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| +400.0% |    +4 |   0.1% → 0.3% |         1 → 5 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` ← `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| +400.0% |    +4 |   0.1% → 0.3% |         1 → 5 | `grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h94e7046187d85f2c` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|     new |    +3 |   0.0% → 0.2% |         0 → 3 | `std::sys::fs::wasi::File::read::h8232d76d60e44d8c` ← `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c` ← `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc` ← `std::sys::fs::metadata::hdcd8f9e8b2f2c00f` ← `ignore::dir::create_gitignore::hc0316ef1c0b7d680` ← `ignore::dir::Ignore::add_child_path::h6a713aee03bd741c` ← `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `grep_searcher::line_buffer::LineBuffer::consume::hc9a233e0612896bb` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `realloc` ← `__rustc[de2ca18b4c54d5b8]::__rdl_realloc` ← `__rustc[de2ca18b4c54d5b8]::__rust_realloc` ← `alloc::raw_vec::finish_grow::h883a8d31765632bb` ← `alloc::raw_vec::RawVec<T,A>::grow_one::h1919c1b59e650a69` ← `regex_automata::nfa::thompson::compiler::Utf8Compiler::compile_from::h3b9cb06d69b7c19a` ← `regex_automata::nfa::thompson::compiler::Utf8Compiler::add::h086c42d494bc3b44` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h3d5b56e2ae763b7c` ← `rg::flags::hiargs::HiArgs::matcher_rust::h588fe5fb74eaa90c` ← `rg::flags::hiargs::HiArgs::matcher::h4cd5cce1bf4e51ef` |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c` ← `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h3d5b56e2ae763b7c` ← `rg::flags::hiargs::HiArgs::matcher_rust::h588fe5fb74eaa90c` ← `rg::flags::hiargs::HiArgs::matcher::h4cd5cce1bf4e51ef`                                                                                                                                                                                                                                                                                                                                                       |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc` ← `std::sys::fs::metadata::hdcd8f9e8b2f2c00f` ← `std::path::Path::is_dir::h5099abd2bec689bf` ← `rg::flags::hiargs::HiArgs::from_low_args::h2f5a87ca1cd13674` ← `rg::flags::parse::parse::h38a2d29d25bdc6ca`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc` ← `std::sys::fs::wasi::File::open::h8a7338de04990a87` ← `std::sys::fs::read_dir::ha7c42c7f1d1342c7` ← `walkdir::IntoIter::push::hd4f7e0d64e301f35` ← `walkdir::IntoIter::handle_entry::hce73640b4e97d04d` ← `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec` ← `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `alloc::raw_vec::RawVec<T,A>::grow_one::h1919c1b59e650a69` ← `regex_automata::nfa::thompson::compiler::Utf8Compiler::compile_from::h3b9cb06d69b7c19a` ← `regex_automata::nfa::thompson::compiler::Utf8Compiler::add::h086c42d494bc3b44` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h3d5b56e2ae763b7c` ← `rg::flags::hiargs::HiArgs::matcher_rust::h588fe5fb74eaa90c` ← `rg::flags::hiargs::HiArgs::matcher::h4cd5cce1bf4e51ef`                                                                                                                                                           |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `core::ptr::drop_in_place<grep_printer::standard::StandardSink<&&grep_regex::matcher::RegexMatcher,termcolor::Buffer>>::hbf053ffc776565c8` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `dlmalloc` ← `malloc` ← `__rustc[de2ca18b4c54d5b8]::__rdl_alloc` ← `__rustc[de2ca18b4c54d5b8]::__rust_alloc` ← `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h3d5b56e2ae763b7c` ← `rg::flags::hiargs::HiArgs::matcher_rust::h588fe5fb74eaa90c` ← `rg::flags::hiargs::HiArgs::matcher::h4cd5cce1bf4e51ef`                                                                                                                                                                                                                        |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `grep_searcher::line_buffer::LineBuffer::roll::h1febcc8e30111384` ← `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `rg::main::h48cdb4f451392473` ← `std::sys::backtrace::__rust_begin_short_backtrace::h2ed9349bc2d884c3` ← `std::rt::lang_start::{{closure}}::h41bc00d8d2fff90c` ← `std::rt::lang_start_internal::h472f826eb9e04ba3` ← `__main_void` ← `_start`

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------: | ----: | ----------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -98.6% |   -72 | 4.9% → 0.1% |  73 → 1 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h0e4730bb974babaf` ← `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `grep_searcher::line_buffer::LineBuffer::ensure_capacity::h333c7f79dd476085` ← `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` ← `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` ← `rg::search::search_path::hc9c33e5557259a77`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `grep_searcher::line_buffer::LineBuffer::buffer::hdbb680d5371ba197` ← `grep_searcher::line_buffer::LineBuffer::fill::hb18db7b73f074672` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` ← `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` ← `rg::search::search_path::hc9c33e5557259a77`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::hc692d714ac45497e` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line::h944e35f059f4ffd0` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::he6dae18e1f851c8f` ← `grep_searcher::searcher::Searcher::search_path::hb1bed019eac6b951` ← `rg::search::search_path::hc9c33e5557259a77`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `dlfree` ← `realloc` ← `__rustc[de2ca18b4c54d5b8]::__rdl_realloc` ← `__rustc[de2ca18b4c54d5b8]::__rust_realloc` ← `alloc::raw_vec::finish_grow::h883a8d31765632bb` ← `alloc::raw_vec::RawVec<T,A>::grow_one::h3650b60bef38754f` ← `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6` ← `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` ← `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` ← `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `dlmalloc` ← `realloc` ← `__rustc[de2ca18b4c54d5b8]::__rdl_realloc` ← `__rustc[de2ca18b4c54d5b8]::__rust_realloc` ← `alloc::raw_vec::finish_grow::h883a8d31765632bb` ← `alloc::raw_vec::RawVec<T,A>::grow_one::h1919c1b59e650a69` ← `regex_automata::nfa::thompson::compiler::Utf8Compiler::compile_from::h3b9cb06d69b7c19a` ← `regex_automata::nfa::thompson::compiler::Utf8Compiler::add::h086c42d494bc3b44` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` ← `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` ← `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b` |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `grep_searcher::line_buffer::LineBuffer::buffer::h13fdc309364eef12` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `malloc` ← `__rustc[de2ca18b4c54d5b8]::__rdl_alloc` ← `__rustc[de2ca18b4c54d5b8]::__rust_alloc` ← `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd` ← `grep_regex::non_matching::remove_matching_bytes::h466c403f2dec8f64` ← `grep_regex::non_matching::remove_matching_bytes::h466c403f2dec8f64` ← `grep_regex::config::ConfiguredHIR::non_matching_bytes::h428c42950c89243c` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` ← `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` ← `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `regex_automata::nfa::thompson::builder::Builder::add_range::ha0cf890db9ce3ddb` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` ← `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` ← `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b`                                                                                                                                                                                                                                                                                                                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `regex_automata::nfa::thompson::nfa::Inner::add::h27576382997714a6` ← `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` ← `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` ← `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h7c7655da2505df18` ← `rg::flags::hiargs::HiArgs::matcher_rust::he61e05bf33fc9a89` ← `rg::flags::hiargs::HiArgs::matcher::h289ebcf900b5847b`                                                                                                                                                                                                                                                                                                                                                    |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `std::path::Path::_strip_prefix::h008f5fce2b1085d6` ← `ignore::dir::Ignore::matched_dir_entry::h255b5e781f647e14` ← `ignore::walk::Walk::skip_entry::ha89dda192b745166` ← `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h41ce0019185441c0`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
