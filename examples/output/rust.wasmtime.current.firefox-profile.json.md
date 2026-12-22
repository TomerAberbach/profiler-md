# Sampling profile

Collected 1,914 samples in an 11.22s recording.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Native           | 99.2% |   1,898 |
| Standard library |  0.8% |      16 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── … 1,914 samples (100.0%) std::sys::backtrace::__rust_begin_short_backtrace::h2ed9349bc2d884c3
    └── 1,914 samples (100.0%) rg::main::h48cdb4f451392473
        ├── 1,891 samples (98.8%) rg::search::search_path::h30d0ad200dee3479
        │   ├── 1,890 samples (98.7%) grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5
        │   │   ├── 1,887 samples (98.6%) grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998
        │   │   │   ├── 1,326 samples (69.3%) grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1
        │   │   │   │   ├── 1,296 samples (67.7%) regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78
        │   │   │   │   │   └── 1,295 samples (67.7%) <regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd
        │   │   │   │   │       └── 1,290 samples (67.4%) regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e
        │   │   │   │   ├── 21 samples (1.1%) grep_searcher::lines::count::h9186b648ee19bfa0
        │   │   │   │   ├── 5 samples (0.3%) grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h94e7046187d85f2c
        │   │   │   │   └── 3 samples (0.2%) <grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::h31e645d2b7a53268
        │   │   │   │       └── 3 samples (0.2%) grep_printer::standard::StandardImpl<M,W>::sink::hd1e2910ae1fcf41c
        │   │   │   │           ├── 1 sample (0.1%) grep_printer::util::PrinterPath::as_hyperlink::h7d54d84b6c710bd0
        │   │   │   │           └── 1 sample (0.1%) std::io::Write::write_all::h530702751edf3f28
        │   │   │   ├── 305 samples (15.9%) grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92
        │   │   │   │   └── 304 samples (15.9%, self 17.0% globally) grep_searcher::lines::count::h9186b648ee19bfa0
        │   │   │   ├── 252 samples (13.2%, self 12.9%) grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945
        │   │   │   │   ├── 4 samples (0.2%) <encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c
        │   │   │   │   │   └── 3 samples (0.2%) std::sys::fs::wasi::File::read::h8232d76d60e44d8c
        │   │   │   │   ├── 1 sample (0.1%) grep_searcher::line_buffer::LineBuffer::free_buffer::h0e4730bb974babaf
        │   │   │   │   └── 1 sample (0.1%) grep_searcher::line_buffer::LineBuffer::roll::h1febcc8e30111384
        │   │   │   ├── 2 samples (0.1%) grep_searcher::line_buffer::LineBuffer::consume::hc9a233e0612896bb
        │   │   │   └── 1 sample (0.1%) grep_searcher::line_buffer::LineBuffer::buffer::h13fdc309364eef12
        │   │   └── … 1 sample (0.1%) strlen
        │   └── 1 sample (0.1%) core::ptr::drop_in_place<grep_printer::standard::StandardSink<&&grep_regex::matcher::RegexMatcher,termcolor::Buffer>>::hbf053ffc776565c8
        ├── 12 samples (0.6%) <core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11
        │   ├── … 9 samples (0.5%) <std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d
        │   └── … 2 samples (0.1%) __rustc[de2ca18b4c54d5b8]::__rust_dealloc
        ├── … 9 samples (0.5%) regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4
        │   ├── … 8 samples (0.4%) regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f
        │   │   ├── … 5 samples (0.3%) regex_automata::nfa::thompson::compiler::Utf8Compiler::add::h086c42d494bc3b44
        │   │   │   └── 4 samples (0.2%) regex_automata::nfa::thompson::compiler::Utf8Compiler::compile_from::h3b9cb06d69b7c19a
        │   │   │       ├── 3 samples (0.2%) alloc::raw_vec::RawVec<T,A>::grow_one::h1919c1b59e650a69
        │   │   │       │   └── … 2 samples (0.1%) realloc
        │   │   │       └── 1 sample (0.1%) regex_automata::nfa::thompson::compiler::Utf8Compiler::compile::h3952af85861da3b4
        │   │   └── … 1 sample (0.1%) dlmalloc
        │   └── 1 sample (0.1%) regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558
        └── 2 samples (0.1%) rg::flags::parse::parse::h38a2d29d25bdc6ca
            └── 2 samples (0.1%) rg::flags::hiargs::HiArgs::from_low_args::h2f5a87ca1cd13674
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                                                                                                                   | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 67.4% |   1,290 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e`                                                                              | `<unknown>` |
| 17.0% |     325 | `grep_searcher::lines::count::h9186b648ee19bfa0`                                                                                           | `<unknown>` |
| 12.9% |     246 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945`                                                                          | `<unknown>` |
|  0.5% |       9 | `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d`                                         | `<unknown>` |
|  0.3% |       6 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc`                                                                                                | `<unknown>` |
|  0.3% |       5 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd`                       | `<unknown>` |
|  0.3% |       5 | `grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h94e7046187d85f2c`                                                       | `<unknown>` |
|  0.2% |       3 | `std::sys::fs::wasi::File::read::h8232d76d60e44d8c`                                                                                        | `<unknown>` |
|  0.1% |       2 | `grep_searcher::line_buffer::LineBuffer::consume::hc9a233e0612896bb`                                                                       | `<unknown>` |
|  0.1% |       2 | `realloc`                                                                                                                                  | `<unknown>` |
|  0.1% |       2 | `std::io::Write::write_all::h530702751edf3f28`                                                                                             | `<unknown>` |
|  0.1% |       1 | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c`                                                       | `<unknown>` |
|  0.1% |       1 | `alloc::raw_vec::RawVec<T,A>::grow_one::h1919c1b59e650a69`                                                                                 | `<unknown>` |
|  0.1% |       1 | `core::ptr::drop_in_place<grep_printer::standard::StandardSink<&&grep_regex::matcher::RegexMatcher,termcolor::Buffer>>::hbf053ffc776565c8` | `<unknown>` |
|  0.1% |       1 | `dlmalloc`                                                                                                                                 | `<unknown>` |
|  0.1% |       1 | `grep_printer::util::PrinterPath::as_hyperlink::h7d54d84b6c710bd0`                                                                         | `<unknown>` |
|  0.1% |       1 | `grep_searcher::line_buffer::LineBuffer::buffer::h13fdc309364eef12`                                                                        | `<unknown>` |
|  0.1% |       1 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h0e4730bb974babaf`                                                                   | `<unknown>` |
|  0.1% |       1 | `grep_searcher::line_buffer::LineBuffer::roll::h1febcc8e30111384`                                                                          | `<unknown>` |
|  0.1% |       1 | `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5`                                                                        | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                                                                                             | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| 67.4% |   1,290 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e`                                                        | `<unknown>` |
| 17.0% |     325 | `grep_searcher::lines::count::h9186b648ee19bfa0`                                                                     | `<unknown>` |
| 12.9% |     246 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945`                                                    | `<unknown>` |
|  0.3% |       6 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc`                                                                          | `<unknown>` |
|  0.3% |       5 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |
|  0.3% |       5 | `grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h94e7046187d85f2c`                                 | `<unknown>` |
|  0.1% |       2 | `grep_searcher::line_buffer::LineBuffer::consume::hc9a233e0612896bb`                                                 | `<unknown>` |
|  0.1% |       2 | `realloc`                                                                                                            | `<unknown>` |
|  0.1% |       1 | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c`                                 | `<unknown>` |
|  0.1% |       1 | `dlmalloc`                                                                                                           | `<unknown>` |
|  0.1% |       1 | `grep_printer::util::PrinterPath::as_hyperlink::h7d54d84b6c710bd0`                                                   | `<unknown>` |
|  0.1% |       1 | `grep_searcher::line_buffer::LineBuffer::buffer::h13fdc309364eef12`                                                  | `<unknown>` |
|  0.1% |       1 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h0e4730bb974babaf`                                             | `<unknown>` |
|  0.1% |       1 | `grep_searcher::line_buffer::LineBuffer::roll::h1febcc8e30111384`                                                    | `<unknown>` |
|  0.1% |       1 | `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5`                                                  | `<unknown>` |
|  0.1% |       1 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1`                                         | `<unknown>` |
|  0.1% |       1 | `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92`                                                  | `<unknown>` |
|  0.1% |       1 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998`                                           | `<unknown>` |
|  0.1% |       1 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78`                                                 | `<unknown>` |
|  0.1% |       1 | `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558`                                          | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e` (`<unknown>`)

|      % | Samples | Caller                                                                                                               | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |   1,290 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |

##### `grep_searcher::lines::count::h9186b648ee19bfa0` (`<unknown>`)

|     % | Samples | Caller                                                                       | Location    |
| ----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| 93.5% |     304 | `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92`          | `<unknown>` |
|  6.5% |      21 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` (`<unknown>`)

|      % | Samples | Caller                                                                     | Location    |
| -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 100.0% |     246 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d` (`<unknown>`)

|      % | Samples | Caller                                                                                  | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       9 | `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce` | `<unknown>` |

##### `__rustc[de2ca18b4c54d5b8]::__rust_dealloc` (`<unknown>`)

|     % | Samples | Caller                                                                    | Location    |
| ----: | ------: | ------------------------------------------------------------------------- | ----------- |
| 50.0% |       3 | `std::sys::fs::metadata::hdcd8f9e8b2f2c00f`                               | `<unknown>` |
| 33.3% |       2 | `std::sys::fs::wasi::File::open::h8a7338de04990a87`                       | `<unknown>` |
| 16.7% |       1 | `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` | `<unknown>` |

##### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` (`<unknown>`)

|      % | Samples | Caller                                                               | Location    |
| -----: | ------: | -------------------------------------------------------------------- | ----------- |
| 100.0% |       5 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h94e7046187d85f2c` (`<unknown>`)

|      % | Samples | Caller                                                                       | Location    |
| -----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| 100.0% |       5 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |

##### `std::sys::fs::wasi::File::read::h8232d76d60e44d8c` (`<unknown>`)

|      % | Samples | Caller                                                                               | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------ | ----------- |
| 100.0% |       3 | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::consume::hc9a233e0612896bb` (`<unknown>`)

|      % | Samples | Caller                                                                     | Location    |
| -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 100.0% |       2 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `realloc` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       2 | `__rustc[de2ca18b4c54d5b8]::__rdl_realloc` | `<unknown>` |

##### `std::io::Write::write_all::h530702751edf3f28` (`<unknown>`)

|     % | Samples | Caller                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 50.0% |       1 | `grep_printer::standard::StandardImpl<M,W>::sink::hd1e2910ae1fcf41c`       | `<unknown>` |
| 50.0% |       1 | `grep_printer::standard::StandardImpl<M,W>::write_path::h586c53efef7e22a4` | `<unknown>` |

##### `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c` (`<unknown>`)

|      % | Samples | Caller                                                            | Location    |
| -----: | ------: | ----------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` | `<unknown>` |

##### `alloc::raw_vec::RawVec<T,A>::grow_one::h1919c1b59e650a69` (`<unknown>`)

|      % | Samples | Caller                                                                                   | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `regex_automata::nfa::thompson::compiler::Utf8Compiler::compile_from::h3b9cb06d69b7c19a` | `<unknown>` |

##### `core::ptr::drop_in_place<grep_printer::standard::StandardSink<&&grep_regex::matcher::RegexMatcher,termcolor::Buffer>>::hbf053ffc776565c8` (`<unknown>`)

|      % | Samples | Caller                                       | Location    |
| -----: | ------: | -------------------------------------------- | ----------- |
| 100.0% |       1 | `rg::search::search_path::h30d0ad200dee3479` | `<unknown>` |

##### `dlmalloc` (`<unknown>`)

|      % | Samples | Caller   | Location    |
| -----: | ------: | -------- | ----------- |
| 100.0% |       1 | `malloc` | `<unknown>` |

##### `grep_printer::util::PrinterPath::as_hyperlink::h7d54d84b6c710bd0` (`<unknown>`)

|      % | Samples | Caller                                                               | Location    |
| -----: | ------: | -------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `grep_printer::standard::StandardImpl<M,W>::sink::hd1e2910ae1fcf41c` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::buffer::h13fdc309364eef12` (`<unknown>`)

|      % | Samples | Caller                                                                     | Location    |
| -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::free_buffer::h0e4730bb974babaf` (`<unknown>`)

|      % | Samples | Caller                                                            | Location    |
| -----: | ------: | ----------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::roll::h1febcc8e30111384` (`<unknown>`)

|      % | Samples | Caller                                                            | Location    |
| -----: | ------: | ----------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` | `<unknown>` |

##### `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` (`<unknown>`)

|      % | Samples | Caller                                       | Location    |
| -----: | ------: | -------------------------------------------- | ----------- |
| 100.0% |       1 | `rg::search::search_path::h30d0ad200dee3479` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` (`<unknown>`)

|      % | Samples | Caller                                                                     | Location    |
| -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92` (`<unknown>`)

|      % | Samples | Caller                                                                     | Location    |
| -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` (`<unknown>`)

|      % | Samples | Caller                                                              | Location    |
| -----: | ------: | ------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` | `<unknown>` |

##### `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` (`<unknown>`)

|      % | Samples | Caller                                                                       | Location    |
| -----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |

##### `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558` (`<unknown>`)

|      % | Samples | Caller                                                                          | Location    |
| -----: | ------: | ------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` | `<unknown>` |

### Total samples

Functions with the most samples collected within the function and its callees.

|      % | Samples | Function                                                                                                                | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |   1,914 | `__main_void`                                                                                                           | `<unknown>` |
| 100.0% |   1,914 | `_start`                                                                                                                | `<unknown>` |
| 100.0% |   1,914 | `rg::main::h48cdb4f451392473`                                                                                           | `<unknown>` |
| 100.0% |   1,914 | `std::rt::lang_start::{{closure}}::h41bc00d8d2fff90c`                                                                   | `<unknown>` |
| 100.0% |   1,914 | `std::rt::lang_start_internal::h472f826eb9e04ba3`                                                                       | `<unknown>` |
| 100.0% |   1,914 | `std::sys::backtrace::__rust_begin_short_backtrace::h2ed9349bc2d884c3`                                                  | `<unknown>` |
|  98.8% |   1,891 | `rg::search::search_path::h30d0ad200dee3479`                                                                            | `<unknown>` |
|  98.7% |   1,890 | `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5`                                                     | `<unknown>` |
|  98.6% |   1,887 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998`                                              | `<unknown>` |
|  69.3% |   1,326 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1`                                            | `<unknown>` |
|  67.7% |   1,296 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78`                                                    | `<unknown>` |
|  67.7% |   1,295 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd`    | `<unknown>` |
|  67.4% |   1,290 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e`                                                           | `<unknown>` |
|  17.0% |     325 | `grep_searcher::lines::count::h9186b648ee19bfa0`                                                                        | `<unknown>` |
|  15.9% |     305 | `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92`                                                     | `<unknown>` |
|  13.2% |     252 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945`                                                       | `<unknown>` |
|   0.6% |      12 | `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11` | `<unknown>` |
|   0.5% |      10 | `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec`                                | `<unknown>` |
|   0.5% |       9 | `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce`                                 | `<unknown>` |
|   0.5% |       9 | `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d`                      | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|      % | Samples | Function                                                                                                             | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |   1,914 | `__main_void`                                                                                                        | `<unknown>` |
| 100.0% |   1,914 | `_start`                                                                                                             | `<unknown>` |
| 100.0% |   1,914 | `rg::main::h48cdb4f451392473`                                                                                        | `<unknown>` |
|  98.8% |   1,891 | `rg::search::search_path::h30d0ad200dee3479`                                                                         | `<unknown>` |
|  98.7% |   1,890 | `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5`                                                  | `<unknown>` |
|  98.6% |   1,887 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998`                                           | `<unknown>` |
|  69.3% |   1,326 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1`                                         | `<unknown>` |
|  67.7% |   1,296 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78`                                                 | `<unknown>` |
|  67.7% |   1,295 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |
|  67.4% |   1,290 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e`                                                        | `<unknown>` |
|  17.0% |     325 | `grep_searcher::lines::count::h9186b648ee19bfa0`                                                                     | `<unknown>` |
|  15.9% |     305 | `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92`                                                  | `<unknown>` |
|  13.2% |     252 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945`                                                    | `<unknown>` |
|   0.5% |      10 | `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec`                             | `<unknown>` |
|   0.5% |       9 | `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7`                                                     | `<unknown>` |
|   0.5% |       9 | `grep_regex::matcher::RegexMatcherBuilder::build_many::h3d5b56e2ae763b7c`                                            | `<unknown>` |
|   0.5% |       9 | `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf`                                            | `<unknown>` |
|   0.5% |       9 | `regex_automata::meta::strategy::new::h4b5ea50b93715738`                                                             | `<unknown>` |
|   0.5% |       9 | `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4`                                      | `<unknown>` |
|   0.5% |       9 | `rg::flags::hiargs::HiArgs::matcher::h4cd5cce1bf4e51ef`                                                              | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `__main_void` (`<unknown>`)

|      % | Samples | Caller   | Location    |
| -----: | ------: | -------- | ----------- |
| 100.0% |   1,914 | `_start` | `<unknown>` |

##### `rg::main::h48cdb4f451392473` (`<unknown>`)

|      % | Samples | Caller                                                                 | Location    |
| -----: | ------: | ---------------------------------------------------------------------- | ----------- |
| 100.0% |   1,914 | `std::sys::backtrace::__rust_begin_short_backtrace::h2ed9349bc2d884c3` | `<unknown>` |

##### `std::rt::lang_start::{{closure}}::h41bc00d8d2fff90c` (`<unknown>`)

|      % | Samples | Caller                                            | Location    |
| -----: | ------: | ------------------------------------------------- | ----------- |
| 100.0% |   1,914 | `std::rt::lang_start_internal::h472f826eb9e04ba3` | `<unknown>` |

##### `std::rt::lang_start_internal::h472f826eb9e04ba3` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |   1,914 | `__main_void` | `<unknown>` |

##### `std::sys::backtrace::__rust_begin_short_backtrace::h2ed9349bc2d884c3` (`<unknown>`)

|      % | Samples | Caller                                                | Location    |
| -----: | ------: | ----------------------------------------------------- | ----------- |
| 100.0% |   1,914 | `std::rt::lang_start::{{closure}}::h41bc00d8d2fff90c` | `<unknown>` |

##### `rg::search::search_path::h30d0ad200dee3479` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |   1,891 | `rg::main::h48cdb4f451392473` | `<unknown>` |

##### `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` (`<unknown>`)

|      % | Samples | Caller                                       | Location    |
| -----: | ------: | -------------------------------------------- | ----------- |
| 100.0% |   1,890 | `rg::search::search_path::h30d0ad200dee3479` | `<unknown>` |

##### `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` (`<unknown>`)

|      % | Samples | Caller                                                              | Location    |
| -----: | ------: | ------------------------------------------------------------------- | ----------- |
| 100.0% |   1,887 | `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` (`<unknown>`)

|      % | Samples | Caller                                                                     | Location    |
| -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 100.0% |   1,326 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` (`<unknown>`)

|      % | Samples | Caller                                                                       | Location    |
| -----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| 100.0% |   1,296 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |

##### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` (`<unknown>`)

|      % | Samples | Caller                                                               | Location    |
| -----: | ------: | -------------------------------------------------------------------- | ----------- |
| 100.0% |   1,295 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` | `<unknown>` |

##### `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e` (`<unknown>`)

|      % | Samples | Caller                                                                                                               | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |   1,290 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |

##### `grep_searcher::lines::count::h9186b648ee19bfa0` (`<unknown>`)

|     % | Samples | Caller                                                                       | Location    |
| ----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| 93.5% |     304 | `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92`          | `<unknown>` |
|  6.5% |      21 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92` (`<unknown>`)

|      % | Samples | Caller                                                                     | Location    |
| -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 100.0% |     305 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` (`<unknown>`)

|      % | Samples | Caller                                                                     | Location    |
| -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 100.0% |     252 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |

##### `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      12 | `rg::main::h48cdb4f451392473` | `<unknown>` |

##### `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec` (`<unknown>`)

|      % | Samples | Caller                                                                                                                  | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      10 | `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11` | `<unknown>` |

##### `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce` (`<unknown>`)

|      % | Samples | Caller                                                                                   | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       9 | `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec` | `<unknown>` |

##### `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d` (`<unknown>`)

|      % | Samples | Caller                                                                                  | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       9 | `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce` | `<unknown>` |

##### `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` (`<unknown>`)

|      % | Samples | Caller                                                                    | Location    |
| -----: | ------: | ------------------------------------------------------------------------- | ----------- |
| 100.0% |       9 | `grep_regex::matcher::RegexMatcherBuilder::build_many::h3d5b56e2ae763b7c` | `<unknown>` |

##### `grep_regex::matcher::RegexMatcherBuilder::build_many::h3d5b56e2ae763b7c` (`<unknown>`)

|      % | Samples | Caller                                                       | Location    |
| -----: | ------: | ------------------------------------------------------------ | ----------- |
| 100.0% |       9 | `rg::flags::hiargs::HiArgs::matcher_rust::h588fe5fb74eaa90c` | `<unknown>` |

##### `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` (`<unknown>`)

|      % | Samples | Caller                                                           | Location    |
| -----: | ------: | ---------------------------------------------------------------- | ----------- |
| 100.0% |       9 | `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` | `<unknown>` |

##### `regex_automata::meta::strategy::new::h4b5ea50b93715738` (`<unknown>`)

|      % | Samples | Caller                                                                    | Location    |
| -----: | ------: | ------------------------------------------------------------------------- | ----------- |
| 100.0% |       9 | `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` | `<unknown>` |

##### `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` (`<unknown>`)

|      % | Samples | Caller                                                   | Location    |
| -----: | ------: | -------------------------------------------------------- | ----------- |
| 100.0% |       9 | `regex_automata::meta::strategy::new::h4b5ea50b93715738` | `<unknown>` |

##### `rg::flags::hiargs::HiArgs::matcher::h4cd5cce1bf4e51ef` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       9 | `rg::main::h48cdb4f451392473` | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `__main_void` (`<unknown>`)

|      % | Samples | Callee                                            | Location    |
| -----: | ------: | ------------------------------------------------- | ----------- |
| 100.0% |   1,914 | `std::rt::lang_start_internal::h472f826eb9e04ba3` | `<unknown>` |

##### `_start` (`<unknown>`)

|      % | Samples | Callee        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |   1,914 | `__main_void` | `<unknown>` |

##### `rg::main::h48cdb4f451392473` (`<unknown>`)

|     % | Samples | Callee                                                                                                                  | Location    |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------- | ----------- |
| 98.8% |   1,891 | `rg::search::search_path::h30d0ad200dee3479`                                                                            | `<unknown>` |
|  0.6% |      12 | `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11` | `<unknown>` |
|  0.5% |       9 | `rg::flags::hiargs::HiArgs::matcher::h4cd5cce1bf4e51ef`                                                                 | `<unknown>` |
|  0.1% |       2 | `rg::flags::parse::parse::h38a2d29d25bdc6ca`                                                                            | `<unknown>` |

##### `std::rt::lang_start::{{closure}}::h41bc00d8d2fff90c` (`<unknown>`)

|      % | Samples | Callee                                                                 | Location    |
| -----: | ------: | ---------------------------------------------------------------------- | ----------- |
| 100.0% |   1,914 | `std::sys::backtrace::__rust_begin_short_backtrace::h2ed9349bc2d884c3` | `<unknown>` |

##### `std::rt::lang_start_internal::h472f826eb9e04ba3` (`<unknown>`)

|      % | Samples | Callee                                                | Location    |
| -----: | ------: | ----------------------------------------------------- | ----------- |
| 100.0% |   1,914 | `std::rt::lang_start::{{closure}}::h41bc00d8d2fff90c` | `<unknown>` |

##### `std::sys::backtrace::__rust_begin_short_backtrace::h2ed9349bc2d884c3` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |   1,914 | `rg::main::h48cdb4f451392473` | `<unknown>` |

##### `rg::search::search_path::h30d0ad200dee3479` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                     | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 99.9% |   1,890 | `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5`                                                                        | `<unknown>` |
|  0.1% |       1 | `core::ptr::drop_in_place<grep_printer::standard::StandardSink<&&grep_regex::matcher::RegexMatcher,termcolor::Buffer>>::hbf053ffc776565c8` | `<unknown>` |

##### `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` (`<unknown>`)

|     % | Samples | Callee                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 99.8% |   1,887 | `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` | `<unknown>` |
|  0.1% |       2 | `std::fs::OpenOptions::_open::hbeb7d79a5eaf614f`                           | `<unknown>` |

##### `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` (`<unknown>`)

|     % | Samples | Callee                                                                       | Location    |
| ----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| 70.3% |   1,326 | `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` | `<unknown>` |
| 16.2% |     305 | `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92`          | `<unknown>` |
| 13.4% |     252 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945`            | `<unknown>` |
|  0.1% |       2 | `grep_searcher::line_buffer::LineBuffer::consume::hc9a233e0612896bb`         | `<unknown>` |
|  0.1% |       1 | `grep_searcher::line_buffer::LineBuffer::buffer::h13fdc309364eef12`          | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` (`<unknown>`)

|     % | Samples | Callee                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 97.7% |   1,296 | `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78`                                   | `<unknown>` |
|  1.6% |      21 | `grep_searcher::lines::count::h9186b648ee19bfa0`                                                       | `<unknown>` |
|  0.4% |       5 | `grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h94e7046187d85f2c`                   | `<unknown>` |
|  0.2% |       3 | `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::h31e645d2b7a53268` | `<unknown>` |

##### `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` (`<unknown>`)

|     % | Samples | Callee                                                                                                               | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| 99.9% |   1,295 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` | `<unknown>` |

##### `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` (`<unknown>`)

|     % | Samples | Callee                                                        | Location    |
| ----: | ------: | ------------------------------------------------------------- | ----------- |
| 99.6% |   1,290 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e` | `<unknown>` |

##### `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92` (`<unknown>`)

|     % | Samples | Callee                                           | Location    |
| ----: | ------: | ------------------------------------------------ | ----------- |
| 99.7% |     304 | `grep_searcher::lines::count::h9186b648ee19bfa0` | `<unknown>` |

##### `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` (`<unknown>`)

|    % | Samples | Callee                                                                               | Location    |
| ---: | ------: | ------------------------------------------------------------------------------------ | ----------- |
| 1.6% |       4 | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c` | `<unknown>` |
| 0.4% |       1 | `grep_searcher::line_buffer::LineBuffer::free_buffer::h0e4730bb974babaf`             | `<unknown>` |
| 0.4% |       1 | `grep_searcher::line_buffer::LineBuffer::roll::h1febcc8e30111384`                    | `<unknown>` |

##### `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11` (`<unknown>`)

|     % | Samples | Callee                                                                                   | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------- | ----------- |
| 83.3% |      10 | `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec` | `<unknown>` |
| 16.7% |       2 | `ignore::dir::Ignore::add_child_path::h6a713aee03bd741c`                                 | `<unknown>` |

##### `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec` (`<unknown>`)

|     % | Samples | Callee                                                                                  | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| 90.0% |       9 | `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce` | `<unknown>` |
| 10.0% |       1 | `walkdir::IntoIter::handle_entry::hce73640b4e97d04d`                                    | `<unknown>` |

##### `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce` (`<unknown>`)

|      % | Samples | Callee                                                                                             | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       9 | `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d` | `<unknown>` |

##### `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` (`<unknown>`)

|      % | Samples | Callee                                                                    | Location    |
| -----: | ------: | ------------------------------------------------------------------------- | ----------- |
| 100.0% |       9 | `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` | `<unknown>` |

##### `grep_regex::matcher::RegexMatcherBuilder::build_many::h3d5b56e2ae763b7c` (`<unknown>`)

|      % | Samples | Callee                                                           | Location    |
| -----: | ------: | ---------------------------------------------------------------- | ----------- |
| 100.0% |       9 | `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` | `<unknown>` |

##### `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` (`<unknown>`)

|      % | Samples | Callee                                                   | Location    |
| -----: | ------: | -------------------------------------------------------- | ----------- |
| 100.0% |       9 | `regex_automata::meta::strategy::new::h4b5ea50b93715738` | `<unknown>` |

##### `regex_automata::meta::strategy::new::h4b5ea50b93715738` (`<unknown>`)

|      % | Samples | Callee                                                                          | Location    |
| -----: | ------: | ------------------------------------------------------------------------------- | ----------- |
| 100.0% |       9 | `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` | `<unknown>` |

##### `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` (`<unknown>`)

|     % | Samples | Callee                                                                                                     | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------- | ----------- |
| 88.9% |       8 | `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` | `<unknown>` |
| 11.1% |       1 | `regex_automata::nfa::thompson::builder::Builder::build::h35919999e1874558`                                | `<unknown>` |

##### `rg::flags::hiargs::HiArgs::matcher::h4cd5cce1bf4e51ef` (`<unknown>`)

|      % | Samples | Callee                                                       | Location    |
| -----: | ------: | ------------------------------------------------------------ | ----------- |
| 100.0% |       9 | `rg::flags::hiargs::HiArgs::matcher_rust::h588fe5fb74eaa90c` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `rg::main::h48cdb4f451392473` ← `std::sys::backtrace::__rust_begin_short_backtrace::h2ed9349bc2d884c3` ← `std::rt::lang_start::{{closure}}::h41bc00d8d2fff90c` ← `std::rt::lang_start_internal::h472f826eb9e04ba3` ← `__main_void` ← `_start`

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 67.4% |   1,290 | `regex_automata::hybrid::search::find_fwd::h91e9fba482bc056e` ← `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` ← `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 15.9% |     304 | `grep_searcher::lines::count::h9186b648ee19bfa0` ← `grep_searcher::searcher::core::Core<M,S>::roll::h5fd2d1ded94edf92` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 12.9% |     246 | `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  1.1% |      21 | `grep_searcher::lines::count::h9186b648ee19bfa0` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.5% |       9 | `<std::sys::fs::wasi::ReadDir as core::iter::traits::iterator::Iterator>::next::h1adf5efcae08af2d` ← `<std::fs::ReadDir as core::iter::traits::iterator::Iterator>::next::h4994875ce8d5c7ce` ← `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec` ← `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.3% |       5 | `<regex_automata::meta::strategy::Core as regex_automata::meta::strategy::Strategy>::search_half::h29e22e156d1b11dd` ← `regex_automata::meta::regex::Regex::search_half::h1620609ddb35ac78` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  0.3% |       5 | `grep_searcher::searcher::core::Core<M,S>::after_context_by_line::h94e7046187d85f2c` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.2% |       3 | `std::sys::fs::wasi::File::read::h8232d76d60e44d8c` ← `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c` ← `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.1% |       2 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc` ← `std::sys::fs::metadata::hdcd8f9e8b2f2c00f` ← `ignore::dir::create_gitignore::hc0316ef1c0b7d680` ← `ignore::dir::Ignore::add_child_path::h6a713aee03bd741c` ← `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.1% |       2 | `grep_searcher::line_buffer::LineBuffer::consume::hc9a233e0612896bb` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  0.1% |       2 | `realloc` ← `__rustc[de2ca18b4c54d5b8]::__rdl_realloc` ← `__rustc[de2ca18b4c54d5b8]::__rust_realloc` ← `alloc::raw_vec::finish_grow::h883a8d31765632bb` ← `alloc::raw_vec::RawVec<T,A>::grow_one::h1919c1b59e650a69` ← `regex_automata::nfa::thompson::compiler::Utf8Compiler::compile_from::h3b9cb06d69b7c19a` ← `regex_automata::nfa::thompson::compiler::Utf8Compiler::add::h086c42d494bc3b44` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h3d5b56e2ae763b7c` ← `rg::flags::hiargs::HiArgs::matcher_rust::h588fe5fb74eaa90c` ← `rg::flags::hiargs::HiArgs::matcher::h4cd5cce1bf4e51ef` |
|  0.1% |       1 | `<encoding_rs_io::DecodeReaderBytes<R,B> as std::io::Read>::read::h8a2774a80fe8867c` ← `grep_searcher::line_buffer::LineBuffer::fill::hbac63e811d20e945` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.1% |       1 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h3d5b56e2ae763b7c` ← `rg::flags::hiargs::HiArgs::matcher_rust::h588fe5fb74eaa90c` ← `rg::flags::hiargs::HiArgs::matcher::h4cd5cce1bf4e51ef`                                                                                                                                                                                                                                                                                                                                                       |
|  0.1% |       1 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc` ← `std::sys::fs::metadata::hdcd8f9e8b2f2c00f` ← `std::path::Path::is_dir::h5099abd2bec689bf` ← `rg::flags::hiargs::HiArgs::from_low_args::h2f5a87ca1cd13674` ← `rg::flags::parse::parse::h38a2d29d25bdc6ca`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  0.1% |       1 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc` ← `std::sys::fs::wasi::File::open::h8a7338de04990a87` ← `std::fs::OpenOptions::_open::hbeb7d79a5eaf614f` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  0.1% |       1 | `__rustc[de2ca18b4c54d5b8]::__rust_dealloc` ← `std::sys::fs::wasi::File::open::h8a7338de04990a87` ← `std::sys::fs::read_dir::ha7c42c7f1d1342c7` ← `walkdir::IntoIter::push::hd4f7e0d64e301f35` ← `walkdir::IntoIter::handle_entry::hce73640b4e97d04d` ← `<walkdir::IntoIter as core::iter::traits::iterator::Iterator>::next::h63321392e98a77ec` ← `<core::iter::adapters::filter_map::FilterMap<I,F> as core::iter::traits::iterator::Iterator>::next::h1b2328ecd1812c11`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.1% |       1 | `alloc::raw_vec::RawVec<T,A>::grow_one::h1919c1b59e650a69` ← `regex_automata::nfa::thompson::compiler::Utf8Compiler::compile_from::h3b9cb06d69b7c19a` ← `regex_automata::nfa::thompson::compiler::Utf8Compiler::add::h086c42d494bc3b44` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h3d5b56e2ae763b7c` ← `rg::flags::hiargs::HiArgs::matcher_rust::h588fe5fb74eaa90c` ← `rg::flags::hiargs::HiArgs::matcher::h4cd5cce1bf4e51ef`                                                                                                                                                           |
|  0.1% |       1 | `core::ptr::drop_in_place<grep_printer::standard::StandardSink<&&grep_regex::matcher::RegexMatcher,termcolor::Buffer>>::hbf053ffc776565c8` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  0.1% |       1 | `dlmalloc` ← `malloc` ← `__rustc[de2ca18b4c54d5b8]::__rdl_alloc` ← `__rustc[de2ca18b4c54d5b8]::__rust_alloc` ← `regex_syntax::utf8::Utf8Sequences::new::h0ef89a927dd928fd` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_concat::hcddfa39c04a6ed79` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c::h1b825e976fce6c9f` ← `regex_automata::nfa::thompson::compiler::Compiler::c_cap::h8e9ad3221d0687df` ← `<core::iter::adapters::map::Map<I,F> as core::iter::traits::iterator::Iterator>::next::h19ecd03fbf17c29b` ← `regex_automata::nfa::thompson::compiler::Compiler::compile::h357e719e20ff00c4` ← `regex_automata::meta::strategy::new::h4b5ea50b93715738` ← `regex_automata::meta::regex::Builder::build_from_hir::h2eae30fe9336aecf` ← `grep_regex::config::ConfiguredHIR::to_regex::hf9ea605f7d08c8b7` ← `grep_regex::matcher::RegexMatcherBuilder::build_many::h3d5b56e2ae763b7c` ← `rg::flags::hiargs::HiArgs::matcher_rust::h588fe5fb74eaa90c` ← `rg::flags::hiargs::HiArgs::matcher::h4cd5cce1bf4e51ef`                                                                                                                                                                                                                        |
|  0.1% |       1 | `grep_printer::util::PrinterPath::as_hyperlink::h7d54d84b6c710bd0` ← `grep_printer::standard::StandardImpl<M,W>::sink::hd1e2910ae1fcf41c` ← `<grep_printer::standard::StandardSink<M,W> as grep_searcher::sink::Sink>::matched::h31e645d2b7a53268` ← `grep_searcher::searcher::core::Core<M,S>::match_by_line::hd9ccbf78b0d838e1` ← `grep_searcher::searcher::glue::ReadByLine<M,R,S>::run::h2fcb225dd7201998` ← `grep_searcher::searcher::Searcher::search_path::h37cfd5fcf4b9d4b5` ← `rg::search::search_path::h30d0ad200dee3479`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
