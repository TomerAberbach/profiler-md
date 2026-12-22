# Trace

Recorded 32,466 events over 10.26s.

| Category    |     % |    Time |  Count |
| ----------- | ----: | ------: | -----: |
| Compilation | 94.0% |   9.65s |  6,460 |
| Script      |  4.4% | 451.9ms | 25,639 |
| Other       |  1.0% | 104.7ms |     49 |
| I/O         |  0.5% |  56.3ms |    318 |

## Threads

Threads with the most time in spans.

|      % |   Time |  Count | Thread      |
| -----: | -----: | -----: | ----------- |
| 100.0% | 10.26s | 32,466 | `(unnamed)` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |    Mean |     Max | Span                    |
| ----: | ------: | ----: | ------: | ------: | ----------------------- |
| 87.1% |   8.93s |   140 |  63.8ms | 132.5ms | `try_compile`           |
|  5.7% | 583.8ms |     1 | 583.8ms | 583.8ms | `generate`              |
|  1.0% | 104.7ms |    49 |   2.1ms |  31.7ms | `execute_process`       |
|  0.9% |  88.1ms |     1 |  88.1ms |  88.1ms | `try_run`               |
|  0.6% |  58.7ms |   206 |   0.3ms |   3.8ms | `include`               |
|  0.6% |  57.4ms | 7,664 |   7.5µs |   0.5ms | `if`                    |
|  0.4% |  36.5ms | 5,669 |   6.4µs |   0.6ms | `set`                   |
|  0.3% |  32.1ms |   241 |   0.1ms |   3.5ms | `file`                  |
|  0.3% |  27.4ms |    19 |   1.4ms |   3.6ms | `find_package`          |
|  0.3% |  27.3ms | 2,650 |  10.3µs |   1.1ms | `string`                |
|  0.2% |  24.7ms | 2,499 |   9.9µs |   0.8ms | `list`                  |
|  0.2% |  23.3ms |    16 |   1.5ms |   9.4ms | `add_subdirectory`      |
|  0.1% |  13.5ms |     1 |  13.5ms |  13.5ms | `configure`             |
|  0.1% |  13.4ms |    19 |   0.7ms |   4.1ms | `find_library`          |
|  0.1% |  10.7ms |     2 |   5.4ms |   8.3ms | `curl_add_manual_pages` |
|  0.1% |   9.1ms |   330 |  27.7µs |   0.5ms | `message`               |
|  0.1% |   8.2ms |    58 |   0.1ms |   3.5ms | `check_include_file`    |
|  0.1% |   8.1ms |   139 |   0.1ms |   0.3ms | `add_executable`        |
|  0.1% |   8.1ms | 1,383 |   5.9µs |   0.1ms | `unset`                 |
|  0.1% |   7.7ms |    13 |   0.6ms |   5.3ms | `install`               |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time | Count |    Mean |     Max | Span                                                                |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------------------------------- |
| 87.1% |   8.93s |   140 |  63.8ms | 132.5ms | `try_compile`                                                       |
|  5.7% | 583.8ms |     1 | 583.8ms | 583.8ms | `generate`                                                          |
|  0.9% |  88.1ms |     1 |  88.1ms |  88.1ms | `try_run`                                                           |
|  0.1% |  13.5ms |     1 |  13.5ms |  13.5ms | `configure`                                                         |
| <0.1% |   3.7ms |   960 |   3.8µs |   0.5ms | `libcurl_shared`                                                    |
| <0.1% |   3.2ms | 1,028 |   3.1µs |   0.4ms | `Threads::Threads`                                                  |
| <0.1% |   2.4ms |   711 |   3.4µs |   0.3ms | `(unnamed)`                                                         |
| <0.1% |   1.5ms |   132 |  11.3µs |   0.5ms | `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                    |
| <0.1% |   1.3ms |   132 |   9.5µs |   0.1ms | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                                   |
| <0.1% |   1.2ms |   471 |   2.4µs |   0.1ms | `TRUE`                                                              |
| <0.1% |   1.1ms |   132 |   8.4µs |  42.0µs | `$<BOOL:>`                                                          |
| <0.1% |   1.1ms |   132 |   8.2µs |   0.4ms | `BOOL`                                                              |
| <0.1% |   0.9ms |   136 |   6.7µs |   0.1ms | `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>` |
| <0.1% |   0.9ms |   119 |   7.6µs |   0.6ms | `OpenSSL::Crypto`                                                   |
| <0.1% |   0.9ms |   136 |   6.6µs |  49.0µs | `$<BUILD_INTERFACE:/src/curl/include>`                              |
| <0.1% |   0.7ms |   136 |   4.9µs |   0.2ms | `BUILD_INTERFACE`                                                   |
| <0.1% |   0.6ms |   136 |   4.5µs |   0.1ms | `$<INSTALL_INTERFACE:include>`                                      |
| <0.1% |   0.4ms |     2 |   0.2ms |   0.4ms | `/src/curl/build/CMakeFiles/curl-ca-firefox`                        |
| <0.1% |   0.3ms |    97 |   3.5µs |   0.1ms | `ZLIB::ZLIB`                                                        |
| <0.1% |   0.3ms |    95 |   3.4µs |   0.1ms | `CURL::nghttp2`                                                     |

##### Script

|     % |   Time | Count |   Mean |   Max | Span                                          |
| ----: | -----: | ----: | -----: | ----: | --------------------------------------------- |
|  0.6% | 58.7ms |   206 |  0.3ms | 3.8ms | `include`                                     |
|  0.6% | 57.4ms | 7,664 |  7.5µs | 0.5ms | `if`                                          |
|  0.4% | 36.5ms | 5,669 |  6.4µs | 0.6ms | `set`                                         |
|  0.3% | 27.4ms |    19 |  1.4ms | 3.6ms | `find_package`                                |
|  0.3% | 27.3ms | 2,650 | 10.3µs | 1.1ms | `string`                                      |
|  0.2% | 24.7ms | 2,499 |  9.9µs | 0.8ms | `list`                                        |
|  0.2% | 23.3ms |    16 |  1.5ms | 9.4ms | `add_subdirectory`                            |
|  0.1% | 10.7ms |     2 |  5.4ms | 8.3ms | `curl_add_manual_pages`                       |
|  0.1% |  9.1ms |   330 | 27.7µs | 0.5ms | `message`                                     |
|  0.1% |  8.2ms |    58 |  0.1ms | 3.5ms | `check_include_file`                          |
|  0.1% |  8.1ms |   139 |  0.1ms | 0.3ms | `add_executable`                              |
|  0.1% |  8.1ms | 1,383 |  5.9µs | 0.1ms | `unset`                                       |
|  0.1% |  7.7ms |    13 |  0.6ms | 5.3ms | `install`                                     |
|  0.1% |  6.3ms |     1 |  6.3ms | 6.3ms | `cmake_parse_implicit_link_info2`             |
|  0.1% |  6.1ms |    35 |  0.2ms | 0.3ms | `__check_symbol_exists_impl`                  |
|  0.1% |  5.2ms |    12 |  0.4ms | 2.6ms | `__check_type_size_impl`                      |
| <0.1% |  4.8ms |    97 | 49.8µs | 0.4ms | `cmake_check_common_cleanup`                  |
| <0.1% |  4.2ms |   117 | 36.2µs | 0.2ms | `cmake_check_common_init_compile_flags`       |
| <0.1% |  3.9ms |    17 |  0.2ms | 0.4ms | `find_package_handle_standard_args`           |
| <0.1% |  3.9ms |   116 | 33.7µs | 0.3ms | `cmake_check_common_init_include_directories` |

##### Other

|    % |    Time | Count |  Mean |    Max | Span              |
| ---: | ------: | ----: | ----: | -----: | ----------------- |
| 1.0% | 104.7ms |    49 | 2.1ms | 31.7ms | `execute_process` |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `try_compile`

|     % |    Time | Count |   Mean |     Max | Parent                       |
| ----: | ------: | ----: | -----: | ------: | ---------------------------- |
| 25.3% |   2.26s |    35 | 64.6ms |  97.5ms | `__check_symbol_exists_impl` |
| 19.2% |   1.72s |    24 | 71.6ms |  98.9ms | `check_function_exists`      |
| 16.3% |   1.46s |    23 | 63.3ms | 132.5ms | `curl_internal_test`         |
| 15.3% |   1.37s |    24 | 56.9ms |  96.4ms | `check_include_file`         |
|  8.8% | 782.2ms |    12 | 65.2ms |  99.1ms | `__check_type_size_impl`     |

##### `execute_process`

|     % |   Time | Count |   Mean |    Max | Parent                              |
| ----: | -----: | ----: | -----: | -----: | ----------------------------------- |
| 30.3% | 31.7ms |     1 | 31.7ms | 31.7ms | `cmake_determine_compiler_id_build` |
| 20.0% | 20.9ms |     9 |  2.3ms |  9.3ms | `find_package`                      |
| 14.8% | 15.5ms |    10 |  1.5ms |  3.1ms | `_pkg_check_modules_internal`       |
| 10.8% | 11.3ms |    12 |  0.9ms |  1.6ms | `_pkgconfig_get_combined_flags`     |
|  6.7% |  7.0ms |     9 |  0.8ms |  1.1ms | `_pkgconfig_invoke`                 |

##### `try_run`

|      % |   Time | Count |   Mean |    Max | Parent                    |
| -----: | -----: | ----: | -----: | -----: | ------------------------- |
| 100.0% | 88.1ms |     1 | 88.1ms | 88.1ms | `cmake_check_source_runs` |

##### `include`

|     % |   Time | Count |  Mean |   Max | Parent         |
| ----: | -----: | ----: | ----: | ----: | -------------- |
| 33.6% | 19.7ms |    23 | 0.9ms | 1.6ms | `find_package` |
| 25.3% | 14.8ms |    21 | 0.7ms | 3.8ms | `configure`    |
| 25.0% | 14.7ms |    67 | 0.2ms | 2.3ms | `include`      |
|  8.4% |  4.9ms |    24 | 0.2ms | 1.2ms | `project`      |
|  4.2% |  2.5ms |    45 | 0.1ms | 0.1ms | `_readfile`    |

##### `if`

|     % |  Time | Count |  Mean |   Max | Parent                              |
| ----: | ----: | ----: | ----: | ----: | ----------------------------------- |
| 10.7% | 6.2ms | 1,058 | 5.8µs | 0.5ms | `curl_add_manual_pages`             |
|  8.8% | 5.0ms |   610 | 8.3µs | 0.1ms | `cmake_parse_implicit_link_info2`   |
|  6.5% | 3.7ms |   625 | 6.0µs | 0.1ms | `add_subdirectory`                  |
|  4.4% | 2.5ms |   322 | 7.8µs | 0.2ms | `configure`                         |
|  4.1% | 2.4ms |   338 | 7.0µs | 0.1ms | `find_package_handle_standard_args` |

##### `set`

|    % |  Time | Count |  Mean |    Max | Parent                                  |
| ---: | ----: | ----: | ----: | -----: | --------------------------------------- |
| 8.7% | 3.2ms |   377 | 8.4µs |  0.6ms | `include`                               |
| 8.4% | 3.1ms |   569 | 5.4µs | 41.0µs | `add_subdirectory`                      |
| 4.8% | 1.7ms |   297 | 5.9µs |  0.1ms | `find_package_handle_standard_args`     |
| 4.7% | 1.7ms |   234 | 7.3µs |  0.1ms | `cmake_check_common_init_compile_flags` |
| 4.4% | 1.6ms |   306 | 5.2µs |  0.1ms | `_pkgconfig_add_extra_path`             |

##### `file`

|     % |   Time | Count |  Mean |   Max | Parent                        |
| ----: | -----: | ----: | ----: | ----: | ----------------------------- |
| 40.2% | 12.9ms |   133 | 0.1ms | 0.4ms | `add_subdirectory`            |
| 32.3% | 10.4ms |    35 | 0.3ms | 3.5ms | `__check_type_size_impl`      |
|  9.9% |  3.2ms |    26 | 0.1ms | 0.7ms | `curl_transform_makefile_inc` |
|  5.2% |  1.7ms |     3 | 0.6ms | 1.5ms | `find_package`                |
|  3.5% |  1.1ms |     7 | 0.2ms | 0.5ms | `configure`                   |

##### `find_package`

|     % |   Time | Count |  Mean |   Max | Parent                   |
| ----: | -----: | ----: | ----: | ----: | ------------------------ |
| 79.8% | 21.8ms |     8 | 2.7ms | 3.6ms | `find_package`           |
| 15.2% |  4.2ms |     8 | 0.5ms | 1.1ms | `configure`              |
|  5.0% |  1.4ms |     3 | 0.5ms | 0.7ms | `curl_dependency_option` |

##### `string`

|     % |  Time | Count |   Mean |    Max | Parent                                  |
| ----: | ----: | ----: | -----: | -----: | --------------------------------------- |
| 27.5% | 7.5ms |    91 |  0.1ms |  1.1ms | `curl_transform_makefile_inc`           |
|  9.0% | 2.5ms |   528 |  4.6µs | 22.0µs | `curl_add_manual_pages`                 |
|  7.3% | 2.0ms |   317 |  6.3µs |  0.1ms | `__check_symbol_exists_impl`            |
|  6.4% | 1.8ms |   117 | 15.0µs |  0.2ms | `cmake_check_common_init_compile_flags` |
|  6.4% | 1.8ms |   203 |  8.6µs |  0.3ms | `cmake_parse_implicit_link_info2`       |

##### `list`

|     % |   Time | Count |   Mean |   Max | Parent                                  |
| ----: | -----: | ----: | -----: | ----: | --------------------------------------- |
| 46.5% | 11.5ms | 1,056 | 10.9µs | 0.5ms | `curl_add_manual_pages`                 |
| 27.5% |  6.8ms |   664 | 10.2µs | 0.1ms | `add_subdirectory`                      |
|  4.8% |  1.2ms |   117 | 10.1µs | 0.1ms | `cmake_check_common_init_compile_flags` |
|  4.2% |  1.0ms |     2 |  0.5ms | 0.8ms | `cpack_encode_variables`                |
|  2.5% |  0.6ms |    34 | 17.9µs | 0.3ms | `find_package_handle_standard_args`     |

##### `add_subdirectory`

|     % |   Time | Count |  Mean |   Max | Parent             |
| ----: | -----: | ----: | ----: | ----: | ------------------ |
| 67.7% | 15.8ms |     6 | 2.6ms | 9.4ms | `configure`        |
| 32.3% |  7.5ms |    10 | 0.8ms | 2.0ms | `add_subdirectory` |

##### `find_library`

|     % |   Time | Count |  Mean |   Max | Parent           |
| ----: | -----: | ----: | ----: | ----: | ---------------- |
| 83.6% | 11.2ms |    11 | 1.0ms | 4.1ms | `find_package`   |
| 16.4% |  2.2ms |     8 | 0.3ms | 1.4ms | `_pkg_find_libs` |

##### `curl_add_manual_pages`

|      % |   Time | Count |  Mean |   Max | Parent             |
| -----: | -----: | ----: | ----: | ----: | ------------------ |
| 100.0% | 10.7ms |     2 | 5.4ms | 8.3ms | `add_subdirectory` |

##### `message`

|     % |  Time | Count |   Mean |   Max | Parent                       |
| ----: | ----: | ----: | -----: | ----: | ---------------------------- |
| 18.0% | 1.6ms |    70 | 23.5µs | 0.1ms | `__check_symbol_exists_impl` |
| 14.7% | 1.3ms |    48 | 28.0µs | 0.4ms | `check_include_file`         |
| 12.5% | 1.1ms |    48 | 23.9µs | 0.1ms | `check_function_exists`      |
| 12.5% | 1.1ms |    46 | 24.9µs | 0.2ms | `curl_internal_test`         |
| 12.2% | 1.1ms |    26 | 42.8µs | 0.5ms | `check_include_files`        |

##### `check_include_file`

|     % |  Time | Count |   Mean |   Max | Parent            |
| ----: | ----: | ----: | -----: | ----: | ----------------- |
| 78.5% | 6.5ms |    22 |  0.3ms | 3.5ms | `configure`       |
| 21.5% | 1.8ms |    36 | 49.2µs | 0.2ms | `check_type_size` |

##### `add_executable`

|      % |  Time | Count |  Mean |   Max | Parent             |
| -----: | ----: | ----: | ----: | ----: | ------------------ |
| 100.0% | 8.1ms |   139 | 0.1ms | 0.3ms | `add_subdirectory` |

##### `unset`

|     % |  Time | Count |   Mean |    Max | Parent                       |
| ----: | ----: | ----: | -----: | -----: | ---------------------------- |
| 37.5% | 3.0ms |   485 |  6.3µs |  0.1ms | `cmake_check_common_cleanup` |
| 14.8% | 1.2ms |   208 |  5.8µs | 45.0µs | `_pkgconfig_unset`           |
|  6.1% | 0.5ms |    70 |  7.1µs |  0.1ms | `__check_symbol_exists_impl` |
|  5.7% | 0.5ms |    24 | 19.2µs | 38.0µs | `check_function_exists`      |
|  4.8% | 0.4ms |    80 |  4.9µs | 23.0µs | `_pkgconfig_set`             |

##### `install`

|     % |  Time | Count |  Mean |   Max | Parent             |
| ----: | ----: | ----: | ----: | ----: | ------------------ |
| 93.7% | 7.3ms |     7 | 1.0ms | 5.3ms | `add_subdirectory` |
|  6.3% | 0.5ms |     6 | 0.1ms | 0.2ms | `configure`        |

##### `cmake_parse_implicit_link_info2`

|      % |  Time | Count |  Mean |   Max | Parent                         |
| -----: | ----: | ----: | ----: | ----: | ------------------------------ |
| 100.0% | 6.3ms |     1 | 6.3ms | 6.3ms | `cmake_determine_compiler_abi` |

##### `__check_symbol_exists_impl`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 6.1ms |    35 | 0.2ms | 0.3ms | `check_symbol_exists` |

##### `__check_type_size_impl`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 5.2ms |    12 | 0.4ms | 2.6ms | `check_type_size` |

##### `cmake_check_common_cleanup`

|     % |  Time | Count |   Mean |   Max | Parent                       |
| ----: | ----: | ----: | -----: | ----: | ---------------------------- |
| 39.3% | 1.9ms |    35 |  0.1ms | 0.2ms | `__check_symbol_exists_impl` |
| 28.4% | 1.4ms |    24 |  0.1ms | 0.4ms | `check_function_exists`      |
| 20.4% | 1.0ms |    24 | 41.1µs | 0.1ms | `check_include_file`         |
| 10.7% | 0.5ms |    13 | 39.8µs | 0.1ms | `check_include_files`        |
|  1.1% | 0.1ms |     1 |  0.1ms | 0.1ms | `check_library_exists`       |

##### `cmake_check_common_init_compile_flags`

|     % |   Time | Count |   Mean |    Max | Parent                                 |
| ----: | -----: | ----: | -----: | -----: | -------------------------------------- |
| 99.4% |  4.2ms |   116 | 36.3µs |  0.2ms | `cmake_check_common_init_compile_args` |
|  0.6% | 24.0µs |     1 | 24.0µs | 24.0µs | `check_library_exists`                 |

##### `find_package_handle_standard_args`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 3.9ms |    17 | 0.2ms | 0.4ms | `find_package` |

##### `cmake_check_common_init_include_directories`

|      % |  Time | Count |   Mean |   Max | Parent                                 |
| -----: | ----: | ----: | -----: | ----: | -------------------------------------- |
| 100.0% | 3.9ms |   116 | 33.7µs | 0.3ms | `cmake_check_common_init_compile_args` |

##### `libcurl_shared`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 3.7ms |   960 | 3.8µs | 0.5ms | `generate` |

##### `Threads::Threads`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 3.2ms | 1,028 | 3.1µs | 0.4ms | `generate` |

##### `(unnamed)`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 2.4ms |   711 | 3.4µs | 0.3ms | `generate` |

##### `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|      % |  Time | Count |   Mean |   Max | Parent     |
| -----: | ----: | ----: | -----: | ----: | ---------- |
| 100.0% | 1.5ms |   132 | 11.3µs | 0.5ms | `generate` |

##### `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 1.3ms |   132 | 9.5µs | 0.1ms | `generate` |

##### `TRUE`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 1.2ms |   471 | 2.4µs | 0.1ms | `generate` |

##### `$<BOOL:>`

|      % |  Time | Count |  Mean |    Max | Parent                            |
| -----: | ----: | ----: | ----: | -----: | --------------------------------- |
| 100.0% | 1.1ms |   132 | 8.4µs | 42.0µs | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>` |

##### `BOOL`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 1.1ms |   132 | 8.2µs | 0.4ms | `$<BOOL:>` |

##### `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.9ms |   136 | 6.7µs | 0.1ms | `generate` |

##### `OpenSSL::Crypto`

|     % |   Time | Count |  Mean |   Max | Parent        |
| ----: | -----: | ----: | ----: | ----: | ------------- |
| 94.8% |  0.9ms |    99 | 8.7µs | 0.6ms | `generate`    |
|  5.2% | 47.0µs |    20 | 2.4µs | 3.0µs | `try_compile` |

##### `$<BUILD_INTERFACE:/src/curl/include>`

|      % |  Time | Count |  Mean |    Max | Parent     |
| -----: | ----: | ----: | ----: | -----: | ---------- |
| 100.0% | 0.9ms |   136 | 6.6µs | 49.0µs | `generate` |

##### `BUILD_INTERFACE`

|      % |  Time | Count |  Mean |   Max | Parent                                 |
| -----: | ----: | ----: | ----: | ----: | -------------------------------------- |
| 100.0% | 0.7ms |   136 | 4.9µs | 0.2ms | `$<BUILD_INTERFACE:/src/curl/include>` |

##### `$<INSTALL_INTERFACE:include>`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.6ms |   136 | 4.5µs | 0.1ms | `generate` |

##### `/src/curl/build/CMakeFiles/curl-ca-firefox`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.4ms |     2 | 0.2ms | 0.4ms | `generate` |

##### `ZLIB::ZLIB`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.3ms |    97 | 3.5µs | 0.1ms | `generate` |

##### `CURL::nghttp2`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.3ms |    95 | 3.4µs | 0.1ms | `generate` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |    Mean |     Max | Span                             |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 94.1% |   9.65s |     1 |   9.65s |   9.65s | `configure`                      |
| 87.1% |   8.93s |   140 |  63.8ms | 132.5ms | `try_compile`                    |
| 22.4% |   2.30s |    35 |  65.7ms |  98.3ms | `check_symbol_exists`            |
| 22.3% |   2.29s |    35 |  65.4ms |  98.1ms | `__check_symbol_exists_impl`     |
| 16.9% |   1.74s |    24 |  72.3ms |  99.6ms | `check_function_exists`          |
| 14.2% |   1.46s |    23 |  63.5ms | 132.6ms | `curl_internal_test`             |
| 13.5% |   1.39s |    58 |  23.9ms |  97.5ms | `check_include_file`             |
|  9.4% | 961.3ms |    12 |  80.1ms | 206.5ms | `check_type_size`                |
|  7.8% | 804.9ms |    12 |  67.1ms | 102.1ms | `__check_type_size_impl`         |
|  7.6% | 781.2ms |    13 |  60.1ms |  82.1ms | `check_include_file_concat_curl` |
|  7.6% | 780.7ms |    13 |  60.1ms |  82.1ms | `check_include_files`            |
|  5.9% | 609.2ms |     1 | 609.2ms | 609.2ms | `generate`                       |
|  4.4% | 447.8ms |     7 |  64.0ms |  78.9ms | `cmake_check_source_compiles`    |
|  3.6% | 374.4ms |   206 |   1.8ms | 283.0ms | `include`                        |
|  2.7% | 273.5ms |     4 |  68.4ms |  78.9ms | `check_c_source_compiles`        |
|  2.4% | 244.8ms |    19 |  12.9ms |  70.0ms | `find_package`                   |
|  2.0% | 201.8ms |     1 | 201.8ms | 201.8ms | `project`                        |
|  1.8% | 186.0ms |     2 |  93.0ms |  98.7ms | `curl_openssl_check_exists`      |
|  1.7% | 174.8ms |     3 |  58.3ms |  68.9ms | `check_struct_has_member`        |
|  1.7% | 174.4ms |     3 |  58.1ms |  68.7ms | `check_source_compiles`          |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time | Count |    Mean |     Max | Span                                                                |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------------------------------- |
| 94.1% |   9.65s |     1 |   9.65s |   9.65s | `configure`                                                         |
| 87.1% |   8.93s |   140 |  63.8ms | 132.5ms | `try_compile`                                                       |
|  5.9% | 609.2ms |     1 | 609.2ms | 609.2ms | `generate`                                                          |
|  0.9% |  88.1ms |     1 |  88.1ms |  88.1ms | `try_run`                                                           |
| <0.1% |   3.7ms |   960 |   3.8µs |   0.5ms | `libcurl_shared`                                                    |
| <0.1% |   3.4ms |   132 |  26.1µs |   0.5ms | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                                   |
| <0.1% |   3.2ms | 1,028 |   3.1µs |   0.4ms | `Threads::Threads`                                                  |
| <0.1% |   2.4ms |   711 |   3.4µs |   0.3ms | `(unnamed)`                                                         |
| <0.1% |   2.2ms |   132 |  16.6µs |   0.5ms | `$<BOOL:>`                                                          |
| <0.1% |   1.6ms |   136 |  11.5µs |   0.2ms | `$<BUILD_INTERFACE:/src/curl/include>`                              |
| <0.1% |   1.5ms |   132 |  11.3µs |   0.5ms | `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                    |
| <0.1% |   1.2ms |   471 |   2.4µs |   0.1ms | `TRUE`                                                              |
| <0.1% |   1.1ms |   132 |   8.2µs |   0.4ms | `BOOL`                                                              |
| <0.1% |   0.9ms |   136 |   6.7µs |   0.1ms | `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>` |
| <0.1% |   0.9ms |   119 |   7.6µs |   0.6ms | `OpenSSL::Crypto`                                                   |
| <0.1% |   0.7ms |   136 |   4.9µs |   0.2ms | `BUILD_INTERFACE`                                                   |
| <0.1% |   0.6ms |   136 |   4.5µs |   0.1ms | `$<INSTALL_INTERFACE:include>`                                      |
| <0.1% |   0.4ms |     2 |   0.2ms |   0.4ms | `/src/curl/build/CMakeFiles/curl-ca-firefox`                        |
| <0.1% |   0.3ms |    97 |   3.5µs |   0.1ms | `ZLIB::ZLIB`                                                        |
| <0.1% |   0.3ms |    95 |   3.4µs |   0.1ms | `CURL::nghttp2`                                                     |

##### Script

|     % |    Time | Count |    Mean |     Max | Span                             |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 22.4% |   2.30s |    35 |  65.7ms |  98.3ms | `check_symbol_exists`            |
| 22.3% |   2.29s |    35 |  65.4ms |  98.1ms | `__check_symbol_exists_impl`     |
| 16.9% |   1.74s |    24 |  72.3ms |  99.6ms | `check_function_exists`          |
| 14.2% |   1.46s |    23 |  63.5ms | 132.6ms | `curl_internal_test`             |
| 13.5% |   1.39s |    58 |  23.9ms |  97.5ms | `check_include_file`             |
|  9.4% | 961.3ms |    12 |  80.1ms | 206.5ms | `check_type_size`                |
|  7.8% | 804.9ms |    12 |  67.1ms | 102.1ms | `__check_type_size_impl`         |
|  7.6% | 781.2ms |    13 |  60.1ms |  82.1ms | `check_include_file_concat_curl` |
|  7.6% | 780.7ms |    13 |  60.1ms |  82.1ms | `check_include_files`            |
|  4.4% | 447.8ms |     7 |  64.0ms |  78.9ms | `cmake_check_source_compiles`    |
|  3.6% | 374.4ms |   206 |   1.8ms | 283.0ms | `include`                        |
|  2.7% | 273.5ms |     4 |  68.4ms |  78.9ms | `check_c_source_compiles`        |
|  2.4% | 244.8ms |    19 |  12.9ms |  70.0ms | `find_package`                   |
|  2.0% | 201.8ms |     1 | 201.8ms | 201.8ms | `project`                        |
|  1.8% | 186.0ms |     2 |  93.0ms |  98.7ms | `curl_openssl_check_exists`      |
|  1.7% | 174.8ms |     3 |  58.3ms |  68.9ms | `check_struct_has_member`        |
|  1.7% | 174.4ms |     3 |  58.1ms |  68.7ms | `check_source_compiles`          |
|  1.4% | 139.7ms |    16 |   8.7ms |  60.3ms | `add_subdirectory`               |
|  1.2% | 118.1ms |     1 | 118.1ms | 118.1ms | `cmake_determine_compiler_abi`   |
|  0.9% |  89.1ms |     1 |  89.1ms |  89.1ms | `check_c_source_runs`            |

##### Other

|    % |    Time | Count |  Mean |    Max | Span              |
| ---: | ------: | ----: | ----: | -----: | ----------------- |
| 1.0% | 104.7ms |    49 | 2.1ms | 31.7ms | `execute_process` |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `try_compile`

|     % |    Time | Count |    Mean |     Max | Attribute      | Value                                                                                                                                                                                                                                                                                                                                                      |
| ----: | ------: | ----: | ------: | ------: | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 25.3% |   2.26s |    35 |  64.6ms |  97.6ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:171`                                                                                                                                                                                                                                                                                           |
| 19.2% |   1.72s |    24 |  71.6ms |  98.9ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckFunctionExists.cmake:144`                                                                                                                                                                                                                                                                                         |
| 16.3% |   1.46s |    23 |  63.3ms | 132.5ms | `location`     | `/src/curl/CMake/Macros.cmake:44`                                                                                                                                                                                                                                                                                                                          |
| 15.3% |   1.37s |    24 |  56.9ms |  96.4ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckIncludeFile.cmake:157`                                                                                                                                                                                                                                                                                            |
|  8.8% | 782.2ms |    12 |  65.2ms |  99.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:344`                                                                                                                                                                                                                                                                                               |
|  8.8% | 782.2ms |    12 |  65.2ms |  99.1ms | `functionArgs` | `${result_var} SOURCE_FROM_VAR ${src} src_content COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CTS_ADD_LINK_OPTIONS} ${_CTS_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CTS_INCLUDE_DIRECTORIES} ${_CTS_LINK_DIRECTORIES} COPY_FILE ${bin}`                                                            |
|  5.0% | 443.2ms |     7 |  63.3ms |  78.2ms | `functionArgs` | `${_var} SOURCE_FROM_VAR ${_lang_filename}.${_SRC_EXT} _source COMPILE_DEFINITIONS -D${_var} ${CMAKE_REQUIRED_DEFINITIONS} ${_CSC_ADD_LINK_OPTIONS} ${_CSC_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSC_EXTRA_CMAKE_ARGUMENTS} ${_CSC_INCLUDE_DIRECTORIES} ${_CSC_LINK_DIRECTORIES} OUTPUT_VARIABLE OUTPUT` |
|  1.5% | 132.5ms |     1 | 132.5ms | 132.5ms | `functionArgs` | `HAVE_BOOL_T ${PROJECT_BINARY_DIR} ${PROJECT_SOURCE_DIR}/CMake/CurlTests.c COMPILE_DEFINITIONS -DHAVE_BOOL_T ${CURL_TEST_DEFINES} ${CMAKE_REQUIRED_FLAGS} ${CMAKE_REQUIRED_DEFINITIONS} LINK_LIBRARIES ${CMAKE_REQUIRED_LIBRARIES} OUTPUT_VARIABLE CURL_TEST_OUTPUT`                                                                                       |
|  1.4% | 127.5ms |     1 | 127.5ms | 127.5ms | `functionArgs` | `HAVE_IOCTL_SIOCGIFADDR ${PROJECT_BINARY_DIR} ${PROJECT_SOURCE_DIR}/CMake/CurlTests.c COMPILE_DEFINITIONS -DHAVE_IOCTL_SIOCGIFADDR ${CURL_TEST_DEFINES} ${CMAKE_REQUIRED_FLAGS} ${CMAKE_REQUIRED_DEFINITIONS} LINK_LIBRARIES ${CMAKE_REQUIRED_LIBRARIES} OUTPUT_VARIABLE CURL_TEST_OUTPUT`                                                                 |
|  1.2% | 104.3ms |     1 | 104.3ms | 104.3ms | `functionArgs` | `HAVE_FCNTL_O_NONBLOCK ${PROJECT_BINARY_DIR} ${PROJECT_SOURCE_DIR}/CMake/CurlTests.c COMPILE_DEFINITIONS -DHAVE_FCNTL_O_NONBLOCK ${CURL_TEST_DEFINES} ${CMAKE_REQUIRED_FLAGS} ${CMAKE_REQUIRED_DEFINITIONS} LINK_LIBRARIES ${CMAKE_REQUIRED_LIBRARIES} OUTPUT_VARIABLE CURL_TEST_OUTPUT`                                                                   |

##### `check_symbol_exists`

|    % |   Time | Count |   Mean |    Max | Attribute      | Value                                                             |
| ---: | -----: | ----: | -----: | -----: | -------------- | ----------------------------------------------------------------- |
| 4.3% | 98.3ms |     1 | 98.3ms | 98.3ms | `functionArgs` | `DES_ecb_encrypt;openssl/des.h;HAVE_DES_ECB_ENCRYPT`              |
| 4.3% | 98.1ms |     1 | 98.1ms | 98.1ms | `functionArgs` | `getaddrinfo ${CURL_INCLUDES};stdlib.h;string.h HAVE_GETADDRINFO` |
| 4.0% | 91.3ms |     1 | 91.3ms | 91.3ms | `functionArgs` | `fseeko ${CURL_INCLUDES};stdio.h HAVE_FSEEKO`                     |
| 3.9% | 88.9ms |     1 | 88.9ms | 88.9ms | `functionArgs` | `sigsetjmp setjmp.h HAVE_SIGSETJMP`                               |
| 3.6% | 83.5ms |     1 | 83.5ms | 83.5ms | `functionArgs` | `getpeername ${CURL_INCLUDES} HAVE_GETPEERNAME`                   |
| 4.3% | 98.3ms |     1 | 98.3ms | 98.3ms | `location`     | `/src/curl/CMakeLists.txt:1072`                                   |
| 4.3% | 98.1ms |     1 | 98.1ms | 98.1ms | `location`     | `/src/curl/CMakeLists.txt:1706`                                   |
| 4.0% | 91.3ms |     1 | 91.3ms | 91.3ms | `location`     | `/src/curl/CMakeLists.txt:1832`                                   |
| 3.9% | 88.9ms |     1 | 88.9ms | 88.9ms | `location`     | `/src/curl/CMakeLists.txt:1690`                                   |
| 3.6% | 83.5ms |     1 | 83.5ms | 83.5ms | `location`     | `/src/curl/CMakeLists.txt:1711`                                   |

##### `__check_symbol_exists_impl`

|      % |   Time | Count |   Mean |    Max | Attribute      | Value                                                                                                                                                                                                                                |
| -----: | -----: | ----: | -----: | -----: | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 100.0% |  2.29s |    35 | 65.4ms | 98.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:99`                                                                                                                                                                      |
|   4.3% | 98.1ms |     1 | 98.1ms | 98.1ms | `functionArgs` | `CheckSymbolExists.c DES_ecb_encrypt openssl/des.h HAVE_DES_ECB_ENCRYPT`                                                                                                                                                             |
|   4.3% | 97.9ms |     1 | 97.9ms | 97.9ms | `functionArgs` | `CheckSymbolExists.c getaddrinfo sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/ip.h;netinet/tcp.h;netinet/udp.h;unistd.h;stdlib.h;string.h HAVE_GETADDRINFO` |
|   4.0% | 91.1ms |     1 | 91.1ms | 91.1ms | `functionArgs` | `CheckSymbolExists.c fseeko sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/ip.h;netinet/tcp.h;netinet/udp.h;unistd.h;stdio.h HAVE_FSEEKO`                     |
|   3.9% | 88.3ms |     1 | 88.3ms | 88.3ms | `functionArgs` | `CheckSymbolExists.c sigsetjmp setjmp.h HAVE_SIGSETJMP`                                                                                                                                                                              |
|   3.6% | 83.2ms |     1 | 83.2ms | 83.2ms | `functionArgs` | `CheckSymbolExists.c getpeername sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/ip.h;netinet/tcp.h;netinet/udp.h;unistd.h HAVE_GETPEERNAME`                   |

##### `check_function_exists`

|    % |   Time | Count |   Mean |    Max | Attribute      | Value                                |
| ---: | -----: | ----: | -----: | -----: | -------------- | ------------------------------------ |
| 5.7% | 99.6ms |     1 | 99.6ms | 99.6ms | `functionArgs` | `fchmod HAVE_FCHMOD`                 |
| 5.5% | 95.6ms |     1 | 95.6ms | 95.6ms | `functionArgs` | `if_nametoindex HAVE_IF_NAMETOINDEX` |
| 5.5% | 94.9ms |     1 | 94.9ms | 94.9ms | `functionArgs` | `getpwuid_r HAVE_GETPWUID_R`         |
| 5.2% | 91.0ms |     1 | 91.0ms | 91.0ms | `functionArgs` | `utimes HAVE_UTIMES`                 |
| 5.2% | 90.1ms |     1 | 90.1ms | 90.1ms | `functionArgs` | `realpath HAVE_REALPATH`             |
| 5.7% | 99.6ms |     1 | 99.6ms | 99.6ms | `location`     | `/src/curl/CMakeLists.txt:1729`      |
| 5.5% | 95.6ms |     1 | 95.6ms | 95.6ms | `location`     | `/src/curl/CMakeLists.txt:1731`      |
| 5.5% | 94.9ms |     1 | 94.9ms | 94.9ms | `location`     | `/src/curl/CMakeLists.txt:1693`      |
| 5.2% | 91.0ms |     1 | 91.0ms | 91.0ms | `location`     | `/src/curl/CMakeLists.txt:1687`      |
| 5.2% | 90.1ms |     1 | 90.1ms | 90.1ms | `location`     | `/src/curl/CMakeLists.txt:1732`      |

##### `curl_internal_test`

|     % |    Time | Count |   Mean |     Max | Attribute      | Value                           |
| ----: | ------: | ----: | -----: | ------: | -------------- | ------------------------------- |
| 58.4% | 853.0ms |    13 | 65.6ms | 132.6ms | `functionArgs` | `${_curl_test}`                 |
| 10.3% | 150.6ms |     3 | 50.2ms |  81.2ms | `functionArgs` | `${_curl_test}_REENTRANT`       |
|  5.9% |  86.4ms |     1 | 86.4ms |  86.4ms | `functionArgs` | `HAVE_FILE_OFFSET_BITS`         |
|  5.9% |  86.0ms |     1 | 86.0ms |  86.0ms | `functionArgs` | `HAVE_GLIBC_STRERROR_R`         |
|  5.2% |  75.3ms |     1 | 75.3ms |  75.3ms | `functionArgs` | `HAVE_FSETXATTR_5`              |
| 58.4% | 853.0ms |    13 | 65.6ms | 132.6ms | `location`     | `/src/curl/CMakeLists.txt:1787` |
| 10.3% | 150.6ms |     3 | 50.2ms |  81.2ms | `location`     | `/src/curl/CMakeLists.txt:1797` |
|  5.9% |  86.4ms |     1 | 86.4ms |  86.4ms | `location`     | `/src/curl/CMakeLists.txt:1818` |
|  5.9% |  86.0ms |     1 | 86.0ms |  86.0ms | `location`     | `/src/curl/CMakeLists.txt:1863` |
|  5.2% |  75.3ms |     1 | 75.3ms |  75.3ms | `location`     | `/src/curl/CMakeLists.txt:1759` |

##### `check_include_file`

|    % |   Time | Count |   Mean |    Max | Attribute      | Value                                                        |
| ---: | -----: | ----: | -----: | -----: | -------------- | ------------------------------------------------------------ |
| 7.1% | 97.9ms |    12 |  8.2ms | 97.5ms | `functionArgs` | `stdint.h HAVE_STDINT_H`                                     |
| 6.6% | 91.9ms |     1 | 91.9ms | 91.9ms | `functionArgs` | `sys/param.h HAVE_SYS_PARAM_H`                               |
| 5.7% | 78.5ms |     1 | 78.5ms | 78.5ms | `functionArgs` | `poll.h HAVE_POLL_H`                                         |
| 5.4% | 75.1ms |     1 | 75.1ms | 75.1ms | `functionArgs` | `sys/ioctl.h HAVE_SYS_IOCTL_H`                               |
| 5.3% | 72.7ms |     1 | 72.7ms | 72.7ms | `functionArgs` | `locale.h HAVE_LOCALE_H`                                     |
| 7.1% | 97.9ms |    12 |  8.2ms | 97.5ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:458` |
| 6.6% | 91.9ms |     1 | 91.9ms | 91.9ms | `location`     | `/src/curl/CMakeLists.txt:1586`                              |
| 5.7% | 78.5ms |     1 | 78.5ms | 78.5ms | `location`     | `/src/curl/CMakeLists.txt:1608`                              |
| 5.4% | 75.1ms |     1 | 75.1ms | 75.1ms | `location`     | `/src/curl/CMakeLists.txt:1585`                              |
| 5.3% | 72.7ms |     1 | 72.7ms | 72.7ms | `location`     | `/src/curl/CMakeLists.txt:1600`                              |

##### `check_type_size`

|     % |    Time | Count |    Mean |     Max | Attribute      | Value                                |
| ----: | ------: | ----: | ------: | ------: | -------------- | ------------------------------------ |
| 21.5% | 206.5ms |     1 | 206.5ms | 206.5ms | `functionArgs` | `size_t SIZEOF_SIZE_T`               |
| 10.7% | 103.0ms |     1 | 103.0ms | 103.0ms | `functionArgs` | `sa_family_t SIZEOF_SA_FAMILY_T`     |
|  9.6% |  92.1ms |     1 |  92.1ms |  92.1ms | `functionArgs` | `curl_socket_t SIZEOF_CURL_SOCKET_T` |
|  8.3% |  79.6ms |     1 |  79.6ms |  79.6ms | `functionArgs` | `ssize_t SIZEOF_SSIZE_T`             |
|  7.6% |  72.7ms |     1 |  72.7ms |  72.7ms | `functionArgs` | `time_t SIZEOF_TIME_T`               |
| 21.5% | 206.5ms |     1 | 206.5ms | 206.5ms | `location`     | `/src/curl/CMakeLists.txt:1638`      |
| 10.7% | 103.0ms |     1 | 103.0ms | 103.0ms | `location`     | `/src/curl/CMakeLists.txt:1766`      |
|  9.6% |  92.1ms |     1 |  92.1ms |  92.1ms | `location`     | `/src/curl/CMakeLists.txt:1845`      |
|  8.3% |  79.6ms |     1 |  79.6ms |  79.6ms | `location`     | `/src/curl/CMakeLists.txt:1639`      |
|  7.6% |  72.7ms |     1 |  72.7ms |  72.7ms | `location`     | `/src/curl/CMakeLists.txt:1643`      |

##### `__check_type_size_impl`

|      % |    Time | Count |   Mean |     Max | Attribute      | Value                                                                                                                                      |
| -----: | ------: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 804.9ms |    12 | 67.1ms | 102.1ms | `functionArgs` | `${TYPE} ${VARIABLE} ${_CHECK_TYPE_SIZE_RESULT_VARIABLE} ${_map_file} ${_CHECK_TYPE_SIZE_BUILTIN_TYPES_ONLY} ${_CHECK_TYPE_SIZE_LANGUAGE}` |
| 100.0% | 804.9ms |    12 | 67.1ms | 102.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:476`                                                                               |

##### `check_include_file_concat_curl`

|     % |   Time | Count |   Mean |    Max | Attribute      | Value                            |
| ----: | -----: | ----: | -----: | -----: | -------------- | -------------------------------- |
| 10.5% | 82.1ms |     1 | 82.1ms | 82.1ms | `functionArgs` | `unistd.h HAVE_UNISTD_H`         |
| 10.5% | 81.8ms |     1 | 81.8ms | 81.8ms | `functionArgs` | `netinet/ip.h HAVE_NETINET_IP_H` |
|  9.9% | 77.3ms |     1 | 77.3ms | 77.3ms | `functionArgs` | `arpa/inet.h HAVE_ARPA_INET_H`   |
|  8.5% | 66.4ms |     1 | 66.4ms | 66.4ms | `functionArgs` | `ifaddrs.h HAVE_IFADDRS_H`       |
|  8.5% | 66.1ms |     1 | 66.1ms | 66.1ms | `functionArgs` | `sys/select.h HAVE_SYS_SELECT_H` |
| 10.5% | 82.1ms |     1 | 82.1ms | 82.1ms | `location`     | `/src/curl/CMakeLists.txt:1616`  |
| 10.5% | 81.8ms |     1 | 81.8ms | 81.8ms | `location`     | `/src/curl/CMakeLists.txt:1605`  |
|  9.9% | 77.3ms |     1 | 77.3ms | 77.3ms | `location`     | `/src/curl/CMakeLists.txt:1595`  |
|  8.5% | 66.4ms |     1 | 66.4ms | 66.4ms | `location`     | `/src/curl/CMakeLists.txt:1597`  |
|  8.5% | 66.1ms |     1 | 66.1ms | 66.1ms | `location`     | `/src/curl/CMakeLists.txt:1589`  |

##### `check_include_files`

|      % |    Time | Count |   Mean |    Max | Attribute      | Value                                             |
| -----: | ------: | ----: | -----: | -----: | -------------- | ------------------------------------------------- |
| 100.0% | 780.7ms |    13 | 60.1ms | 82.1ms | `location`     | `/src/curl/CMake/Macros.cmake:31`                 |
|  10.5% |  82.1ms |     1 | 82.1ms | 82.1ms | `functionArgs` | `${CURL_INCLUDES};unistd.h HAVE_UNISTD_H`         |
|  10.5% |  81.8ms |     1 | 81.8ms | 81.8ms | `functionArgs` | `${CURL_INCLUDES};netinet/ip.h HAVE_NETINET_IP_H` |
|   9.9% |  77.2ms |     1 | 77.2ms | 77.2ms | `functionArgs` | `${CURL_INCLUDES};arpa/inet.h HAVE_ARPA_INET_H`   |
|   8.5% |  66.3ms |     1 | 66.3ms | 66.3ms | `functionArgs` | `${CURL_INCLUDES};ifaddrs.h HAVE_IFADDRS_H`       |
|   8.5% |  66.0ms |     1 | 66.0ms | 66.0ms | `functionArgs` | `${CURL_INCLUDES};sys/select.h HAVE_SYS_SELECT_H` |

##### `cmake_check_source_compiles`

|     % |    Time | Count |   Mean |    Max | Attribute      | Value                                                                                                                                                                                                                                                                                                                                                        |
| ----: | ------: | ----: | -----: | -----: | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 61.1% | 273.4ms |     4 | 68.4ms | 78.9ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckCSourceCompiles.cmake:103`                                                                                                                                                                                                                                                                                          |
| 38.9% | 174.3ms |     3 | 58.1ms | 68.7ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckSourceCompiles.cmake:212`                                                                                                                                                                                                                                                                                           |
| 38.9% | 174.3ms |     3 | 58.1ms | 68.7ms | `functionArgs` | `${_lang} ${_source} ${_var} ${ARGN}`                                                                                                                                                                                                                                                                                                                        |
| 17.6% |  78.9ms |     1 | 78.9ms | 78.9ms | `functionArgs` | `C #undef inline   #ifdef _MSC_VER   #include <winsock2.h>   #endif   #ifndef _WIN32   #include <sys/time.h>   #endif   #include <time.h>   int main(void)   {     struct timeval ts;     ts.tv_sec  = 0;     ts.tv_usec = 0;     (void)ts;     return 0;   } HAVE_STRUCT_TIMEVAL `                                                                          |
| 15.0% |  67.1ms |     1 | 67.1ms | 67.1ms | `functionArgs` | `C #include <pthread.h>  static void* test_func(void* data) {   return data; }  int main(void) {   pthread_t thread;   pthread_create(&thread, NULL, test_func, NULL);   pthread_detach(thread);   pthread_cancel(thread);   pthread_join(thread, NULL);   pthread_atfork(NULL, NULL, NULL);   pthread_exit(NULL);    return 0; }  CMAKE_HAVE_LIBC_PTHREAD ` |
| 14.5% |  64.9ms |     1 | 64.9ms | 64.9ms | `functionArgs` | `C #undef inline     #ifndef _WIN32     #include <sys/socket.h>     #include <sys/time.h>     #endif       #include <netdb.h>     int main(void)     {     #ifndef h_errno       #error force compilation error     #endif       return 0;     } HAVE_H_ERRNO `                                                                                              |
| 14.0% |  62.5ms |     1 | 62.5ms | 62.5ms | `functionArgs` | `C #undef inline       #include <sys/types.h>     #include <sys/time.h>     #include <time.h>     int main(void)     {       struct timespec ts;       (void)clock_gettime(CLOCK_MONOTONIC_RAW, &ts);       return 0;     } HAVE_CLOCK_GETTIME_MONOTONIC_RAW `                                                                                               |

##### `include`

|     % |    Time | Count |    Mean |     Max | Attribute      | Value                                                                                                                    |
| ----: | ------: | ----: | ------: | ------: | -------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 75.6% | 283.0ms |     1 | 283.0ms | 283.0ms | `functionArgs` | `CMake/OtherTests.cmake`                                                                                                 |
|  6.1% |  22.8ms |    17 |   1.3ms |   2.6ms | `functionArgs` | `FindPackageHandleStandardArgs`                                                                                          |
|  4.1% |  15.5ms |     1 |  15.5ms |  15.5ms | `functionArgs` | `CPack`                                                                                                                  |
|  1.9% |   7.1ms |     1 |   7.1ms |   7.1ms | `functionArgs` | `Platform/Linker/${CMAKE_EFFECTIVE_SYSTEM_NAME}-${CMAKE_C_COMPILER_LINKER_ID}-C OPTIONAL RESULT_VARIABLE _INCLUDED_FILE` |
|  1.8% |   6.7ms |     1 |   6.7ms |   6.7ms | `functionArgs` | `GNUInstallDirs`                                                                                                         |
| 75.6% | 283.0ms |     1 | 283.0ms | 283.0ms | `location`     | `/src/curl/CMakeLists.txt:1881`                                                                                          |
|  4.1% |  15.5ms |     1 |  15.5ms |  15.5ms | `location`     | `/src/curl/CMakeLists.txt:2504`                                                                                          |
|  3.0% |  11.4ms |     8 |   1.4ms |   2.6ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:561`                                                             |
|  1.9% |   7.1ms |     1 |   7.1ms |   7.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/Internal/CMakeCLinkerInformation.cmake:28`                                           |
|  1.8% |   6.7ms |     1 |   6.7ms |   6.7ms | `location`     | `/src/curl/CMakeLists.txt:1970`                                                                                          |

##### `check_c_source_compiles`

|     % |   Time | Count |   Mean |    Max | Attribute      | Value                                                                                                                                                                                                                                                                                  |
| ----: | -----: | ----: | -----: | -----: | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 28.9% | 78.9ms |     1 | 78.9ms | 78.9ms | `functionArgs` | `${_source_epilogue}   #ifdef _MSC_VER   #include <winsock2.h>   #endif   #ifndef _WIN32   #include <sys/time.h>   #endif   #include <time.h>   int main(void)   {     struct timeval ts;     ts.tv_sec  = 0;     ts.tv_usec = 0;     (void)ts;     return 0;   } HAVE_STRUCT_TIMEVAL` |
| 24.5% | 67.1ms |     1 | 67.1ms | 67.1ms | `functionArgs` | `${PTHREAD_C_CXX_TEST_SOURCE} CMAKE_HAVE_LIBC_PTHREAD`                                                                                                                                                                                                                                 |
| 23.7% | 64.9ms |     1 | 64.9ms | 64.9ms | `functionArgs` | `${_source_epilogue}     int main(void)     {     #ifndef h_errno       #error force compilation error     #endif       return 0;     } HAVE_H_ERRNO`                                                                                                                                  |
| 22.9% | 62.5ms |     1 | 62.5ms | 62.5ms | `functionArgs` | `${_source_epilogue}     #include <sys/time.h>     #include <time.h>     int main(void)     {       struct timespec ts;       (void)clock_gettime(CLOCK_MONOTONIC_RAW, &ts);       return 0;     } HAVE_CLOCK_GETTIME_MONOTONIC_RAW`                                                   |
| 28.9% | 78.9ms |     1 | 78.9ms | 78.9ms | `location`     | `/src/curl/CMake/OtherTests.cmake:54`                                                                                                                                                                                                                                                  |
| 24.5% | 67.1ms |     1 | 67.1ms | 67.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindThreads.cmake:160`                                                                                                                                                                                                                             |
| 23.7% | 64.9ms |     1 | 64.9ms | 64.9ms | `location`     | `/src/curl/CMake/OtherTests.cmake:101`                                                                                                                                                                                                                                                 |
| 22.9% | 62.5ms |     1 | 62.5ms | 62.5ms | `location`     | `/src/curl/CMake/OtherTests.cmake:140`                                                                                                                                                                                                                                                 |

##### `find_package`

|     % |   Time | Count |   Mean |    Max | Attribute      | Value                             |
| ----: | -----: | ----: | -----: | -----: | -------------- | --------------------------------- |
| 28.6% | 70.0ms |     1 | 70.0ms | 70.0ms | `functionArgs` | `Threads`                         |
| 21.6% | 52.8ms |     8 |  6.6ms |  8.6ms | `functionArgs` | `PkgConfig QUIET`                 |
| 12.0% | 29.4ms |     1 | 29.4ms | 29.4ms | `functionArgs` | `OpenSSL REQUIRED`                |
|  9.5% | 23.4ms |     1 | 23.4ms | 23.4ms | `functionArgs` | `NGHTTP2 MODULE`                  |
|  9.5% | 23.1ms |     1 | 23.1ms | 23.1ms | `functionArgs` | `Libpsl MODULE REQUIRED`          |
| 28.6% | 70.0ms |     1 | 70.0ms | 70.0ms | `location`     | `/src/curl/CMakeLists.txt:638`    |
| 18.4% | 45.1ms |     3 | 15.0ms | 17.3ms | `location`     | `/src/curl/CMake/Macros.cmake:69` |
| 12.0% | 29.4ms |     1 | 29.4ms | 29.4ms | `location`     | `/src/curl/CMakeLists.txt:827`    |
|  9.5% | 23.4ms |     1 | 23.4ms | 23.4ms | `location`     | `/src/curl/CMakeLists.txt:1163`   |
|  9.5% | 23.1ms |     1 | 23.1ms | 23.1ms | `location`     | `/src/curl/CMakeLists.txt:1342`   |

##### `project`

|      % |    Time | Count |    Mean |     Max | Attribute      | Value                                           |
| -----: | ------: | ----: | ------: | ------: | -------------- | ----------------------------------------------- |
| 100.0% | 201.8ms |     1 | 201.8ms | 201.8ms | `functionArgs` | `CURL VERSION ${_curl_version_sem} LANGUAGES C` |
| 100.0% | 201.8ms |     1 | 201.8ms | 201.8ms | `location`     | `/src/curl/CMakeLists.txt:65`                   |

##### `curl_openssl_check_exists`

|     % |   Time | Count |   Mean |    Max | Attribute      | Value                                                |
| ----: | -----: | ----: | -----: | -----: | -------------- | ---------------------------------------------------- |
| 53.0% | 98.7ms |     1 | 98.7ms | 98.7ms | `functionArgs` | `DES_ecb_encrypt openssl/des.h HAVE_DES_ECB_ENCRYPT` |
| 47.0% | 87.3ms |     1 | 87.3ms | 87.3ms | `functionArgs` | `SSL_set0_wbio HAVE_SSL_SET0_WBIO`                   |
| 53.0% | 98.7ms |     1 | 98.7ms | 98.7ms | `location`     | `/src/curl/CMakeLists.txt:1109`                      |
| 47.0% | 87.3ms |     1 | 87.3ms | 87.3ms | `location`     | `/src/curl/CMakeLists.txt:1112`                      |

##### `check_struct_has_member`

|     % |   Time | Count |   Mean |    Max | Attribute      | Value                                                                            |
| ----: | -----: | ----: | -----: | -----: | -------------- | -------------------------------------------------------------------------------- |
| 39.4% | 68.9ms |     1 | 68.9ms | 68.9ms | `functionArgs` | `struct sockaddr_in6 sin6_addr netinet/in.h HAVE_SOCKADDR_IN6_SIN6_ADDR`         |
| 35.0% | 61.2ms |     1 | 61.2ms | 61.2ms | `functionArgs` | `struct sockaddr_in6 sin6_scope_id netinet/in.h HAVE_SOCKADDR_IN6_SIN6_SCOPE_ID` |
| 25.6% | 44.8ms |     1 | 44.8ms | 44.8ms | `functionArgs` | `struct sockaddr_un sun_path sys/un.h USE_UNIX_SOCKETS`                          |
| 39.4% | 68.9ms |     1 | 68.9ms | 68.9ms | `location`     | `/src/curl/CMakeLists.txt:692`                                                   |
| 35.0% | 61.2ms |     1 | 61.2ms | 61.2ms | `location`     | `/src/curl/CMakeLists.txt:691`                                                   |
| 25.6% | 44.8ms |     1 | 44.8ms | 44.8ms | `location`     | `/src/curl/CMakeLists.txt:1441`                                                  |

##### `check_source_compiles`

|      % |    Time | Count |   Mean |    Max | Attribute      | Value                                                                   |
| -----: | ------: | ----: | -----: | -----: | -------------- | ----------------------------------------------------------------------- |
| 100.0% | 174.4ms |     3 | 58.1ms | 68.7ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckStructHasMember.cmake:161`     |
|  39.4% |  68.7ms |     1 | 68.7ms | 68.7ms | `functionArgs` | `C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} HAVE_SOCKADDR_IN6_SIN6_ADDR`     |
|  35.0% |  61.0ms |     1 | 61.0ms | 61.0ms | `functionArgs` | `C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} HAVE_SOCKADDR_IN6_SIN6_SCOPE_ID` |
|  25.6% |  44.7ms |     1 | 44.7ms | 44.7ms | `functionArgs` | `C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} USE_UNIX_SOCKETS`                |

##### `add_subdirectory`

|     % |   Time | Count |   Mean |    Max | Attribute      | Value                                      |
| ----: | -----: | ----: | -----: | -----: | -------------- | ------------------------------------------ |
| 43.2% | 60.3ms |     1 | 60.3ms | 60.3ms | `functionArgs` | `docs`                                     |
| 40.3% | 56.3ms |     1 | 56.3ms | 56.3ms | `functionArgs` | `libcurl`                                  |
| 33.8% | 47.2ms |     1 | 47.2ms | 47.2ms | `functionArgs` | `docs/examples`                            |
| 32.1% | 44.8ms |     1 | 44.8ms | 44.8ms | `functionArgs` | `opts`                                     |
| 15.6% | 21.8ms |     1 | 21.8ms | 21.8ms | `functionArgs` | `tests`                                    |
| 43.2% | 60.3ms |     1 | 60.3ms | 60.3ms | `location`     | `/src/curl/CMakeLists.txt:1987`            |
| 40.3% | 56.3ms |     1 | 56.3ms | 56.3ms | `location`     | `/src/curl/docs/CMakeLists.txt:26`         |
| 33.8% | 47.2ms |     1 | 47.2ms | 47.2ms | `location`     | `/src/curl/CMakeLists.txt:2000`            |
| 32.1% | 44.8ms |     1 | 44.8ms | 44.8ms | `location`     | `/src/curl/docs/libcurl/CMakeLists.txt:87` |
| 15.6% | 21.8ms |     1 | 21.8ms | 21.8ms | `location`     | `/src/curl/CMakeLists.txt:2004`            |

##### `cmake_determine_compiler_abi`

|      % |    Time | Count |    Mean |     Max | Attribute      | Value                                                            |
| -----: | ------: | ----: | ------: | ------: | -------------- | ---------------------------------------------------------------- |
| 100.0% | 118.1ms |     1 | 118.1ms | 118.1ms | `functionArgs` | `C ${CMAKE_ROOT}/Modules/CMakeCCompilerABI.c`                    |
| 100.0% | 118.1ms |     1 | 118.1ms | 118.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeTestCCompiler.cmake:26` |

##### `execute_process`

|     % |   Time | Count |   Mean |    Max | Attribute      | Value                                                                                                                                                                                                                                                                                                                                                 |
| ----: | -----: | ----: | -----: | -----: | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 30.3% | 31.7ms |     1 | 31.7ms | 31.7ms | `functionArgs` | `COMMAND ${CMAKE_${lang}_COMPILER} ${CMAKE_${lang}_COMPILER_ID_ARG1} ${userflags} ${testflags} ${CMAKE_${lang}_COMPILER_ID_FLAGS_ALWAYS} ${src} WORKING_DIRECTORY ${CMAKE_${lang}_COMPILER_ID_DIR} OUTPUT_VARIABLE CMAKE_${lang}_COMPILER_ID_OUTPUT ERROR_VARIABLE CMAKE_${lang}_COMPILER_ID_OUTPUT RESULT_VARIABLE CMAKE_${lang}_COMPILER_ID_RESULT` |
| 14.8% | 15.5ms |    10 |  1.5ms |  3.1ms | `functionArgs` | `COMMAND ${PKG_CONFIG_EXECUTABLE} ${PKG_CONFIG_ARGN} ${_pkg_check_modules_exist_query} OUTPUT_VARIABLE _pkgconfig_module_version RESULT_VARIABLE _pkgconfig_retval ERROR_VARIABLE _pkgconfig_error OUTPUT_STRIP_TRAILING_WHITESPACE ERROR_STRIP_TRAILING_WHITESPACE`                                                                                  |
| 11.1% | 11.6ms |     8 |  1.4ms |  2.6ms | `functionArgs` | `COMMAND ${PKG_CONFIG_EXECUTABLE} ${PKG_CONFIG_ARGN} --version OUTPUT_VARIABLE PkgConfig_VERSION OUTPUT_STRIP_TRAILING_WHITESPACE ERROR_VARIABLE _PKG_CONFIG_VERSION_ERROR ERROR_STRIP_TRAILING_WHITESPACE RESULT_VARIABLE _PKG_CONFIG_VERSION_RESULT`                                                                                                |
|  8.9% |  9.3ms |     1 |  9.3ms |  9.3ms | `functionArgs` | `COMMAND ${PERL_EXECUTABLE} -V:version OUTPUT_VARIABLE PERL_VERSION_OUTPUT_VARIABLE RESULT_VARIABLE PERL_VERSION_RESULT_VARIABLE ERROR_QUIET OUTPUT_STRIP_TRAILING_WHITESPACE`                                                                                                                                                                        |
|  5.8% |  6.1ms |     1 |  6.1ms |  6.1ms | `functionArgs` | `COMMAND ${linker} ${flags} OUTPUT_VARIABLE linker_desc ERROR_VARIABLE linker_desc OUTPUT_STRIP_TRAILING_WHITESPACE ERROR_STRIP_TRAILING_WHITESPACE COMMAND_ERROR_IS_FATAL NONE RESULT_VARIABLE _res`                                                                                                                                                 |
| 30.3% | 31.7ms |     1 | 31.7ms | 31.7ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeDetermineCompilerId.cmake:983`                                                                                                                                                                                                                                                                               |
| 14.8% | 15.5ms |    10 |  1.5ms |  3.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:1226`                                                                                                                                                                                                                                                                                         |
| 11.1% | 11.6ms |     8 |  1.4ms |  2.6ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:530`                                                                                                                                                                                                                                                                                          |
|  8.9% |  9.3ms |     1 |  9.3ms |  9.3ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPerl.cmake:103`                                                                                                                                                                                                                                                                                               |
|  6.7% |  7.0ms |     9 |  0.8ms |  1.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:593`                                                                                                                                                                                                                                                                                          |

##### `check_c_source_runs`

|      % |   Time | Count |   Mean |    Max | Attribute      | Value                                                                                                                                                      |
| -----: | -----: | ----: | -----: | -----: | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 89.1ms |     1 | 89.1ms | 89.1ms | `functionArgs` | `     int main(int argc, char *argv[])     {       (void)argc;       argv[0][0] = ' ';       return (argv[0][0] == ' ') ? 0 : 1;     } HAVE_WRITABLE_ARGV` |
| 100.0% | 89.1ms |     1 | 89.1ms | 89.1ms | `location`     | `/src/curl/CMakeLists.txt:1852`                                                                                                                            |

##### `try_run`

|      % |   Time | Count |   Mean |    Max | Attribute      | Value                                                                                                                                                                                                                                                                                                                                                                                       |
| -----: | -----: | ----: | -----: | -----: | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 88.1ms |     1 | 88.1ms | 88.1ms | `functionArgs` | `${_var}_EXITCODE ${_var}_COMPILED SOURCE_FROM_VAR src.${_SRC_EXT} _source COMPILE_DEFINITIONS -D${_var} ${CMAKE_REQUIRED_DEFINITIONS} ${_CSR_ADD_LINK_OPTIONS} ${_CSR_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSR_EXTRA_CMAKE_ARGUMENTS} -DCMAKE_SKIP_RPATH:BOOL=${CMAKE_SKIP_RPATH} ${_CSR_INCLUDE_DIRECTORIES} ${_CSR_LINK_DIRECTORIES}` |
| 100.0% | 88.1ms |     1 | 88.1ms | 88.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/Internal/CheckSourceRuns.cmake:76`                                                                                                                                                                                                                                                                                                                      |

#### Threads

Threads with the largest contribution to each span's total time.

##### `configure`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 9.65s |     1 | 9.65s | 9.65s | `(unnamed)` |

##### `try_compile`

|      % |  Time | Count |   Mean |     Max | Thread      |
| -----: | ----: | ----: | -----: | ------: | ----------- |
| 100.0% | 8.93s |   140 | 63.8ms | 132.5ms | `(unnamed)` |

##### `check_symbol_exists`

|      % |  Time | Count |   Mean |    Max | Thread      |
| -----: | ----: | ----: | -----: | -----: | ----------- |
| 100.0% | 2.30s |    35 | 65.7ms | 98.3ms | `(unnamed)` |

##### `__check_symbol_exists_impl`

|      % |  Time | Count |   Mean |    Max | Thread      |
| -----: | ----: | ----: | -----: | -----: | ----------- |
| 100.0% | 2.29s |    35 | 65.4ms | 98.1ms | `(unnamed)` |

##### `check_function_exists`

|      % |  Time | Count |   Mean |    Max | Thread      |
| -----: | ----: | ----: | -----: | -----: | ----------- |
| 100.0% | 1.74s |    24 | 72.3ms | 99.6ms | `(unnamed)` |

##### `curl_internal_test`

|      % |  Time | Count |   Mean |     Max | Thread      |
| -----: | ----: | ----: | -----: | ------: | ----------- |
| 100.0% | 1.46s |    23 | 63.5ms | 132.6ms | `(unnamed)` |

##### `check_include_file`

|      % |  Time | Count |   Mean |    Max | Thread      |
| -----: | ----: | ----: | -----: | -----: | ----------- |
| 100.0% | 1.39s |    58 | 23.9ms | 97.5ms | `(unnamed)` |

##### `check_type_size`

|      % |    Time | Count |   Mean |     Max | Thread      |
| -----: | ------: | ----: | -----: | ------: | ----------- |
| 100.0% | 961.3ms |    12 | 80.1ms | 206.5ms | `(unnamed)` |

##### `__check_type_size_impl`

|      % |    Time | Count |   Mean |     Max | Thread      |
| -----: | ------: | ----: | -----: | ------: | ----------- |
| 100.0% | 804.9ms |    12 | 67.1ms | 102.1ms | `(unnamed)` |

##### `check_include_file_concat_curl`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 781.2ms |    13 | 60.1ms | 82.1ms | `(unnamed)` |

##### `check_include_files`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 780.7ms |    13 | 60.1ms | 82.1ms | `(unnamed)` |

##### `generate`

|      % |    Time | Count |    Mean |     Max | Thread      |
| -----: | ------: | ----: | ------: | ------: | ----------- |
| 100.0% | 609.2ms |     1 | 609.2ms | 609.2ms | `(unnamed)` |

##### `cmake_check_source_compiles`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 447.8ms |     7 | 64.0ms | 78.9ms | `(unnamed)` |

##### `include`

|      % |    Time | Count |  Mean |     Max | Thread      |
| -----: | ------: | ----: | ----: | ------: | ----------- |
| 100.0% | 374.4ms |   206 | 1.8ms | 283.0ms | `(unnamed)` |

##### `check_c_source_compiles`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 273.5ms |     4 | 68.4ms | 78.9ms | `(unnamed)` |

##### `find_package`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 244.8ms |    19 | 12.9ms | 70.0ms | `(unnamed)` |

##### `project`

|      % |    Time | Count |    Mean |     Max | Thread      |
| -----: | ------: | ----: | ------: | ------: | ----------- |
| 100.0% | 201.8ms |     1 | 201.8ms | 201.8ms | `(unnamed)` |

##### `curl_openssl_check_exists`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 186.0ms |     2 | 93.0ms | 98.7ms | `(unnamed)` |

##### `check_struct_has_member`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 174.8ms |     3 | 58.3ms | 68.9ms | `(unnamed)` |

##### `check_source_compiles`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 174.4ms |     3 | 58.1ms | 68.7ms | `(unnamed)` |

##### `add_subdirectory`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 139.7ms |    16 | 8.7ms | 60.3ms | `(unnamed)` |

##### `cmake_determine_compiler_abi`

|      % |    Time | Count |    Mean |     Max | Thread      |
| -----: | ------: | ----: | ------: | ------: | ----------- |
| 100.0% | 118.1ms |     1 | 118.1ms | 118.1ms | `(unnamed)` |

##### `execute_process`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 104.7ms |    49 | 2.1ms | 31.7ms | `(unnamed)` |

##### `check_c_source_runs`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 89.1ms |     1 | 89.1ms | 89.1ms | `(unnamed)` |

##### `try_run`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 88.1ms |     1 | 88.1ms | 88.1ms | `(unnamed)` |

##### `libcurl_shared`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 3.7ms |   960 | 3.8µs | 0.5ms | `(unnamed)` |

##### `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 3.4ms |   132 | 26.1µs | 0.5ms | `(unnamed)` |

##### `Threads::Threads`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 3.2ms | 1,028 | 3.1µs | 0.4ms | `(unnamed)` |

##### `(unnamed)`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.4ms |   711 | 3.4µs | 0.3ms | `(unnamed)` |

##### `$<BOOL:>`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 2.2ms |   132 | 16.6µs | 0.5ms | `(unnamed)` |

##### `$<BUILD_INTERFACE:/src/curl/include>`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.6ms |   136 | 11.5µs | 0.2ms | `(unnamed)` |

##### `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.5ms |   132 | 11.3µs | 0.5ms | `(unnamed)` |

##### `TRUE`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.2ms |   471 | 2.4µs | 0.1ms | `(unnamed)` |

##### `BOOL`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.1ms |   132 | 8.2µs | 0.4ms | `(unnamed)` |

##### `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.9ms |   136 | 6.7µs | 0.1ms | `(unnamed)` |

##### `OpenSSL::Crypto`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.9ms |   119 | 7.6µs | 0.6ms | `(unnamed)` |

##### `BUILD_INTERFACE`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.7ms |   136 | 4.9µs | 0.2ms | `(unnamed)` |

##### `$<INSTALL_INTERFACE:include>`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.6ms |   136 | 4.5µs | 0.1ms | `(unnamed)` |

##### `/src/curl/build/CMakeFiles/curl-ca-firefox`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.4ms |     2 | 0.2ms | 0.4ms | `(unnamed)` |

##### `ZLIB::ZLIB`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.3ms |    97 | 3.5µs | 0.1ms | `(unnamed)` |

##### `CURL::nghttp2`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.3ms |    95 | 3.4µs | 0.1ms | `(unnamed)` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `try_compile`

|     % |    Time | Count |   Mean |     Max | Parent                       |
| ----: | ------: | ----: | -----: | ------: | ---------------------------- |
| 25.3% |   2.26s |    35 | 64.6ms |  97.6ms | `__check_symbol_exists_impl` |
| 19.2% |   1.72s |    24 | 71.6ms |  98.9ms | `check_function_exists`      |
| 16.3% |   1.46s |    23 | 63.3ms | 132.5ms | `curl_internal_test`         |
| 15.3% |   1.37s |    24 | 56.9ms |  96.4ms | `check_include_file`         |
|  8.8% | 782.2ms |    12 | 65.2ms |  99.1ms | `__check_type_size_impl`     |

##### `check_symbol_exists`

|     % |   Time | Count |   Mean |    Max | Parent                      |
| ----: | -----: | ----: | -----: | -----: | --------------------------- |
| 95.7% |  2.20s |    34 | 64.8ms | 98.1ms | `configure`                 |
|  4.3% | 98.3ms |     1 | 98.3ms | 98.3ms | `curl_openssl_check_exists` |

##### `__check_symbol_exists_impl`

|      % |  Time | Count |   Mean |    Max | Parent                |
| -----: | ----: | ----: | -----: | -----: | --------------------- |
| 100.0% | 2.29s |    35 | 65.4ms | 98.1ms | `check_symbol_exists` |

##### `check_function_exists`

|     % |   Time | Count |   Mean |    Max | Parent                      |
| ----: | -----: | ----: | -----: | -----: | --------------------------- |
| 95.0% |  1.65s |    23 | 71.7ms | 99.6ms | `configure`                 |
|  5.0% | 87.0ms |     1 | 87.0ms | 87.0ms | `curl_openssl_check_exists` |

##### `curl_internal_test`

|      % |  Time | Count |   Mean |     Max | Parent      |
| -----: | ----: | ----: | -----: | ------: | ----------- |
| 100.0% | 1.46s |    23 | 63.5ms | 132.6ms | `configure` |

##### `check_include_file`

|     % |    Time | Count |   Mean |    Max | Parent            |
| ----: | ------: | ----: | -----: | -----: | ----------------- |
| 88.9% |   1.23s |    22 | 56.0ms | 91.9ms | `configure`       |
| 11.1% | 153.1ms |    36 |  4.3ms | 97.5ms | `check_type_size` |

##### `check_type_size`

|     % |    Time | Count |   Mean |     Max | Parent      |
| ----: | ------: | ----: | -----: | ------: | ----------- |
| 92.5% | 888.8ms |    11 | 80.8ms | 206.5ms | `configure` |
|  7.5% |  72.5ms |     1 | 72.5ms |  72.5ms | `include`   |

##### `__check_type_size_impl`

|      % |    Time | Count |   Mean |     Max | Parent            |
| -----: | ------: | ----: | -----: | ------: | ----------------- |
| 100.0% | 804.9ms |    12 | 67.1ms | 102.1ms | `check_type_size` |

##### `check_include_file_concat_curl`

|      % |    Time | Count |   Mean |    Max | Parent      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 781.2ms |    13 | 60.1ms | 82.1ms | `configure` |

##### `check_include_files`

|      % |    Time | Count |   Mean |    Max | Parent                           |
| -----: | ------: | ----: | -----: | -----: | -------------------------------- |
| 100.0% | 780.7ms |    13 | 60.1ms | 82.1ms | `check_include_file_concat_curl` |

##### `cmake_check_source_compiles`

|     % |    Time | Count |   Mean |    Max | Parent                    |
| ----: | ------: | ----: | -----: | -----: | ------------------------- |
| 61.1% | 273.4ms |     4 | 68.4ms | 78.9ms | `check_c_source_compiles` |
| 38.9% | 174.3ms |     3 | 58.1ms | 68.7ms | `check_source_compiles`   |

##### `include`

|     % |    Time | Count |   Mean |     Max | Parent         |
| ----: | ------: | ----: | -----: | ------: | -------------- |
| 85.5% | 319.9ms |    21 | 15.2ms | 283.0ms | `configure`    |
|  6.4% |  23.9ms |    23 |  1.0ms |   2.6ms | `find_package` |
|  6.3% |  23.7ms |    24 |  1.0ms |   7.1ms | `project`      |
|  4.7% |  17.6ms |    67 |  0.3ms |   2.3ms | `include`      |
|  0.9% |   3.3ms |    45 |  0.1ms |   0.1ms | `_readfile`    |

##### `check_c_source_compiles`

|     % |    Time | Count |   Mean |    Max | Parent                |
| ----: | ------: | ----: | -----: | -----: | --------------------- |
| 75.5% | 206.4ms |     3 | 68.8ms | 78.9ms | `include`             |
| 24.5% |  67.1ms |     1 | 67.1ms | 67.1ms | `_threads_check_libc` |

##### `find_package`

|     % |    Time | Count |   Mean |    Max | Parent                   |
| ----: | ------: | ----: | -----: | -----: | ------------------------ |
| 81.6% | 199.7ms |     8 | 25.0ms | 70.0ms | `configure`              |
| 21.6% |  52.8ms |     8 |  6.6ms |  8.6ms | `find_package`           |
| 18.4% |  45.1ms |     3 | 15.0ms | 17.3ms | `curl_dependency_option` |

##### `project`

|      % |    Time | Count |    Mean |     Max | Parent      |
| -----: | ------: | ----: | ------: | ------: | ----------- |
| 100.0% | 201.8ms |     1 | 201.8ms | 201.8ms | `configure` |

##### `curl_openssl_check_exists`

|      % |    Time | Count |   Mean |    Max | Parent      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 186.0ms |     2 | 93.0ms | 98.7ms | `configure` |

##### `check_struct_has_member`

|      % |    Time | Count |   Mean |    Max | Parent      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 174.8ms |     3 | 58.3ms | 68.9ms | `configure` |

##### `check_source_compiles`

|      % |    Time | Count |   Mean |    Max | Parent                    |
| -----: | ------: | ----: | -----: | -----: | ------------------------- |
| 100.0% | 174.4ms |     3 | 58.1ms | 68.7ms | `check_struct_has_member` |

##### `add_subdirectory`

|      % |    Time | Count |   Mean |    Max | Parent             |
| -----: | ------: | ----: | -----: | -----: | ------------------ |
| 100.0% | 139.7ms |     6 | 23.3ms | 60.3ms | `configure`        |
|  54.6% |  76.2ms |    10 |  7.6ms | 56.3ms | `add_subdirectory` |

##### `cmake_determine_compiler_abi`

|      % |    Time | Count |    Mean |     Max | Parent    |
| -----: | ------: | ----: | ------: | ------: | --------- |
| 100.0% | 118.1ms |     1 | 118.1ms | 118.1ms | `project` |

##### `execute_process`

|     % |   Time | Count |   Mean |    Max | Parent                              |
| ----: | -----: | ----: | -----: | -----: | ----------------------------------- |
| 30.3% | 31.7ms |     1 | 31.7ms | 31.7ms | `cmake_determine_compiler_id_build` |
| 20.0% | 20.9ms |     9 |  2.3ms |  9.3ms | `find_package`                      |
| 14.8% | 15.5ms |    10 |  1.5ms |  3.1ms | `_pkg_check_modules_internal`       |
| 10.8% | 11.3ms |    12 |  0.9ms |  1.6ms | `_pkgconfig_get_combined_flags`     |
|  6.7% |  7.0ms |     9 |  0.8ms |  1.1ms | `_pkgconfig_invoke`                 |

##### `check_c_source_runs`

|      % |   Time | Count |   Mean |    Max | Parent      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 89.1ms |     1 | 89.1ms | 89.1ms | `configure` |

##### `try_run`

|      % |   Time | Count |   Mean |    Max | Parent                    |
| -----: | -----: | ----: | -----: | -----: | ------------------------- |
| 100.0% | 88.1ms |     1 | 88.1ms | 88.1ms | `cmake_check_source_runs` |

##### `libcurl_shared`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 3.7ms |   960 | 3.8µs | 0.5ms | `generate` |

##### `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|      % |  Time | Count |   Mean |   Max | Parent     |
| -----: | ----: | ----: | -----: | ----: | ---------- |
| 100.0% | 3.4ms |   132 | 26.1µs | 0.5ms | `generate` |

##### `Threads::Threads`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 3.2ms | 1,028 | 3.1µs | 0.4ms | `generate` |

##### `(unnamed)`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 2.4ms |   711 | 3.4µs | 0.3ms | `generate` |

##### `$<BOOL:>`

|      % |  Time | Count |   Mean |   Max | Parent                            |
| -----: | ----: | ----: | -----: | ----: | --------------------------------- |
| 100.0% | 2.2ms |   132 | 16.6µs | 0.5ms | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>` |

##### `$<BUILD_INTERFACE:/src/curl/include>`

|      % |  Time | Count |   Mean |   Max | Parent     |
| -----: | ----: | ----: | -----: | ----: | ---------- |
| 100.0% | 1.6ms |   136 | 11.5µs | 0.2ms | `generate` |

##### `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|      % |  Time | Count |   Mean |   Max | Parent     |
| -----: | ----: | ----: | -----: | ----: | ---------- |
| 100.0% | 1.5ms |   132 | 11.3µs | 0.5ms | `generate` |

##### `TRUE`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 1.2ms |   471 | 2.4µs | 0.1ms | `generate` |

##### `BOOL`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 1.1ms |   132 | 8.2µs | 0.4ms | `$<BOOL:>` |

##### `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.9ms |   136 | 6.7µs | 0.1ms | `generate` |

##### `OpenSSL::Crypto`

|     % |   Time | Count |  Mean |   Max | Parent        |
| ----: | -----: | ----: | ----: | ----: | ------------- |
| 94.8% |  0.9ms |    99 | 8.7µs | 0.6ms | `generate`    |
|  5.2% | 47.0µs |    20 | 2.4µs | 3.0µs | `try_compile` |

##### `BUILD_INTERFACE`

|      % |  Time | Count |  Mean |   Max | Parent                                 |
| -----: | ----: | ----: | ----: | ----: | -------------------------------------- |
| 100.0% | 0.7ms |   136 | 4.9µs | 0.2ms | `$<BUILD_INTERFACE:/src/curl/include>` |

##### `$<INSTALL_INTERFACE:include>`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.6ms |   136 | 4.5µs | 0.1ms | `generate` |

##### `/src/curl/build/CMakeFiles/curl-ca-firefox`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.4ms |     2 | 0.2ms | 0.4ms | `generate` |

##### `ZLIB::ZLIB`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.3ms |    97 | 3.5µs | 0.1ms | `generate` |

##### `CURL::nghttp2`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.3ms |    95 | 3.4µs | 0.1ms | `generate` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `configure`

|     % |    Time | Count |   Mean |     Max | Child                   |
| ----: | ------: | ----: | -----: | ------: | ----------------------- |
| 22.8% |   2.20s |    34 | 64.8ms |  98.1ms | `check_symbol_exists`   |
| 17.1% |   1.65s |    23 | 71.7ms |  99.6ms | `check_function_exists` |
| 15.1% |   1.46s |    23 | 63.5ms | 132.6ms | `curl_internal_test`    |
| 12.8% |   1.23s |    22 | 56.0ms |  91.9ms | `check_include_file`    |
|  9.2% | 888.8ms |    11 | 80.8ms | 206.5ms | `check_type_size`       |

##### `try_compile`

|     % |   Time | Count |  Mean |    Max | Child             |
| ----: | -----: | ----: | ----: | -----: | ----------------- |
| <0.1% |  0.1ms |    12 | 4.4µs | 17.0µs | `/usr/include`    |
| <0.1% | 47.0µs |    20 | 2.4µs |  3.0µs | `OpenSSL::Crypto` |

##### `check_symbol_exists`

|     % |  Time | Count |   Mean |    Max | Child                                 |
| ----: | ----: | ----: | -----: | -----: | ------------------------------------- |
| 99.5% | 2.29s |    35 | 65.4ms | 98.1ms | `__check_symbol_exists_impl`          |
|  0.2% | 5.1ms |    35 |  0.1ms |  0.7ms | `__check_symbol_exists_filter_flags`  |
|  0.2% | 3.8ms |    35 |  0.1ms |  0.3ms | `__check_symbol_exists_restore_flags` |
| <0.1% | 0.6ms |    35 | 18.1µs |  0.4ms | `if`                                  |

##### `__check_symbol_exists_impl`

|     % |   Time | Count |   Mean |    Max | Child                          |
| ----: | -----: | ----: | -----: | -----: | ------------------------------ |
| 98.8% |  2.26s |    35 | 64.6ms | 97.6ms | `try_compile`                  |
|  0.5% | 10.7ms |    35 |  0.3ms |  1.1ms | `cmake_check_common_init_args` |
|  0.1% |  3.2ms |    35 |  0.1ms |  0.2ms | `cmake_check_common_cleanup`   |
|  0.1% |  2.0ms |   175 | 11.5µs |  0.1ms | `if`                           |
|  0.1% |  2.0ms |   317 |  6.3µs |  0.1ms | `string`                       |

##### `check_function_exists`

|     % |  Time | Count |   Mean |    Max | Child                          |
| ----: | ----: | ----: | -----: | -----: | ------------------------------ |
| 99.0% | 1.72s |    24 | 71.6ms | 98.9ms | `try_compile`                  |
|  0.5% | 8.5ms |    24 |  0.4ms |  0.8ms | `cmake_check_common_init_args` |
|  0.1% | 2.0ms |    24 |  0.1ms |  0.4ms | `cmake_check_common_cleanup`   |
|  0.1% | 1.7ms |   120 | 14.2µs |  0.2ms | `if`                           |
|  0.1% | 1.1ms |    48 | 23.9µs |  0.1ms | `message`                      |

##### `curl_internal_test`

|     % |  Time | Count |   Mean |     Max | Child         |
| ----: | ----: | ----: | -----: | ------: | ------------- |
| 99.7% | 1.46s |    23 | 63.3ms | 132.5ms | `try_compile` |
|  0.1% | 1.1ms |    46 | 24.9µs |   0.2ms | `message`     |
|  0.1% | 0.8ms |    46 | 16.6µs |  46.0µs | `if`          |
| <0.1% | 0.3ms |    23 | 13.0µs |  25.0µs | `set`         |

##### `check_include_file`

|     % |  Time | Count |   Mean |    Max | Child                                  |
| ----: | ----: | ----: | -----: | -----: | -------------------------------------- |
| 98.5% | 1.37s |    24 | 56.9ms | 96.4ms | `try_compile`                          |
|  0.3% | 3.6ms |    24 |  0.2ms |  0.6ms | `cmake_check_common_init_compile_args` |
|  0.1% | 1.9ms |   202 |  9.2µs |  0.1ms | `if`                                   |
|  0.1% | 1.7ms |    24 |  0.1ms |  0.1ms | `cmake_check_common_cleanup`           |
|  0.1% | 1.3ms |    48 | 28.0µs |  0.4ms | `message`                              |

##### `check_type_size`

|     % |    Time | Count |   Mean |     Max | Child                    |
| ----: | ------: | ----: | -----: | ------: | ------------------------ |
| 83.7% | 804.9ms |    12 | 67.1ms | 102.1ms | `__check_type_size_impl` |
| 15.9% | 153.1ms |    36 |  4.3ms |  97.5ms | `check_include_file`     |
|  0.1% |   0.8ms |    84 |  9.8µs |   0.3ms | `if`                     |
| <0.1% |   0.4ms |    72 |  6.0µs |  18.0µs | `set`                    |
| <0.1% |   0.3ms |    12 | 23.2µs |   0.1ms | `cmake_parse_arguments`  |

##### `__check_type_size_impl`

|     % |    Time | Count |   Mean |    Max | Child                          |
| ----: | ------: | ----: | -----: | -----: | ------------------------------ |
| 97.2% | 782.2ms |    12 | 65.2ms | 99.1ms | `try_compile`                  |
|  1.3% |  10.4ms |    35 |  0.3ms |  3.5ms | `file`                         |
|  0.4% |   3.1ms |    12 |  0.3ms |  0.8ms | `cmake_check_common_init_args` |
|  0.2% |   1.4ms |   163 |  8.7µs | 39.0µs | `if`                           |
|  0.1% |   1.0ms |   147 |  6.8µs |  0.1ms | `set`                          |

##### `check_include_file_concat_curl`

|     % |    Time | Count |   Mean |    Max | Child                 |
| ----: | ------: | ----: | -----: | -----: | --------------------- |
| 99.9% | 780.7ms |    13 | 60.1ms | 82.1ms | `check_include_files` |
| <0.1% |   0.1ms |    12 |  7.4µs | 15.0µs | `list`                |
| <0.1% |   0.1ms |    13 |  4.8µs | 10.0µs | `if`                  |

##### `check_include_files`

|     % |    Time | Count |   Mean |    Max | Child                                  |
| ----: | ------: | ----: | -----: | -----: | -------------------------------------- |
| 98.7% | 770.4ms |    13 | 59.3ms | 81.4ms | `try_compile`                          |
|  0.2% |   1.5ms |    13 |  0.1ms |  0.2ms | `cmake_check_common_init_compile_args` |
|  0.2% |   1.2ms |   117 | 10.2µs |  0.2ms | `if`                                   |
|  0.1% |   1.1ms |    26 | 42.8µs |  0.5ms | `message`                              |
|  0.1% |   0.9ms |   133 |  6.5µs |  0.1ms | `string`                               |

##### `generate`

|    % |  Time | Count |   Mean |   Max | Child                                  |
| ---: | ----: | ----: | -----: | ----: | -------------------------------------- |
| 0.6% | 3.7ms |   960 |  3.8µs | 0.5ms | `libcurl_shared`                       |
| 0.6% | 3.4ms |   132 | 26.1µs | 0.5ms | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`      |
| 0.5% | 3.2ms | 1,028 |  3.1µs | 0.4ms | `Threads::Threads`                     |
| 0.4% | 2.4ms |   711 |  3.4µs | 0.3ms | `(unnamed)`                            |
| 0.3% | 1.6ms |   136 | 11.5µs | 0.2ms | `$<BUILD_INTERFACE:/src/curl/include>` |

##### `cmake_check_source_compiles`

|     % |    Time | Count |   Mean |    Max | Child                          |
| ----: | ------: | ----: | -----: | -----: | ------------------------------ |
| 99.0% | 443.2ms |     7 | 63.3ms | 78.2ms | `try_compile`                  |
|  0.4% |   1.8ms |     7 |  0.3ms |  0.4ms | `cmake_check_common_init_args` |
|  0.1% |   0.4ms |    56 |  7.7µs | 22.0µs | `if`                           |
|  0.1% |   0.3ms |    56 |  5.4µs | 12.0µs | `set`                          |
|  0.1% |   0.3ms |    14 | 20.9µs | 39.0µs | `message`                      |

##### `include`

|     % |    Time | Count |   Mean |    Max | Child                     |
| ----: | ------: | ----: | -----: | -----: | ------------------------- |
| 55.1% | 206.4ms |     3 | 68.8ms | 78.9ms | `check_c_source_compiles` |
| 19.4% |  72.5ms |     1 | 72.5ms | 72.5ms | `check_type_size`         |
|  4.7% |  17.6ms |    67 |  0.3ms |  2.3ms | `include`                 |
|  1.9% |   7.0ms |     2 |  3.5ms |  3.5ms | `cpack_encode_variables`  |
|  1.4% |   5.1ms |     1 |  5.1ms |  5.1ms | `__linux_linker_gnu`      |

##### `check_c_source_compiles`

|      % |    Time | Count |   Mean |    Max | Child                         |
| -----: | ------: | ----: | -----: | -----: | ----------------------------- |
| 100.0% | 273.4ms |     4 | 68.4ms | 78.9ms | `cmake_check_source_compiles` |

##### `find_package`

|     % |   Time | Count |   Mean |    Max | Child                 |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 30.6% | 74.9ms |     8 |  9.4ms | 17.6ms | `pkg_check_modules`   |
| 27.4% | 67.2ms |     1 | 67.2ms | 67.2ms | `_threads_check_libc` |
| 21.6% | 52.8ms |     8 |  6.6ms |  8.6ms | `find_package`        |
|  9.8% | 23.9ms |    23 |  1.0ms |  2.6ms | `include`             |
|  8.5% | 20.9ms |     9 |  2.3ms |  9.3ms | `execute_process`     |

##### `project`

|     % |    Time | Count |    Mean |     Max | Child                              |
| ----: | ------: | ----: | ------: | ------: | ---------------------------------- |
| 58.5% | 118.1ms |     1 | 118.1ms | 118.1ms | `cmake_determine_compiler_abi`     |
| 25.5% |  51.5ms |     1 |  51.5ms |  51.5ms | `cmake_determine_compiler_id`      |
| 11.7% |  23.7ms |    24 |   1.0ms |   7.1ms | `include`                          |
|  0.7% |   1.5ms |     2 |   0.7ms |   1.0ms | `execute_process`                  |
|  0.5% |   1.1ms |     1 |   1.1ms |   1.1ms | `cmake_determine_compiler_support` |

##### `curl_openssl_check_exists`

|     % |   Time | Count |   Mean |    Max | Child                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
| 52.9% | 98.3ms |     1 | 98.3ms | 98.3ms | `check_symbol_exists`    |
| 46.8% | 87.0ms |     1 | 87.0ms | 87.0ms | `check_function_exists`  |
|  0.1% |  0.2ms |     2 |  0.1ms |  0.1ms | `cmake_push_check_state` |
|  0.1% |  0.2ms |     2 |  0.1ms |  0.1ms | `cmake_pop_check_state`  |
| <0.1% |  0.1ms |    14 |  6.1µs | 20.0µs | `if`                     |

##### `check_struct_has_member`

|     % |    Time | Count |   Mean |    Max | Child                   |
| ----: | ------: | ----: | -----: | -----: | ----------------------- |
| 99.8% | 174.4ms |     3 | 58.1ms | 68.7ms | `check_source_compiles` |
| <0.1% |   0.1ms |     6 | 10.2µs | 31.0µs | `if`                    |
| <0.1% |   0.1ms |     9 |  6.6µs | 12.0µs | `set`                   |
| <0.1% |  49.0µs |     3 | 16.3µs | 29.0µs | `string`                |
| <0.1% |  18.0µs |     3 |  6.0µs | 10.0µs | `foreach`               |

##### `check_source_compiles`

|      % |    Time | Count |   Mean |    Max | Child                         |
| -----: | ------: | ----: | -----: | -----: | ----------------------------- |
| 100.0% | 174.3ms |     3 | 58.1ms | 68.7ms | `cmake_check_source_compiles` |

##### `add_subdirectory`

|     % |   Time | Count |   Mean |    Max | Child                         |
| ----: | -----: | ----: | -----: | -----: | ----------------------------- |
| 54.6% | 76.2ms |    10 |  7.6ms | 56.3ms | `add_subdirectory`            |
| 26.1% | 36.5ms |     2 | 18.2ms | 29.4ms | `curl_add_manual_pages`       |
|  9.7% | 13.6ms |    13 |  1.0ms |  2.9ms | `curl_transform_makefile_inc` |
|  9.2% | 12.9ms |   133 |  0.1ms |  0.4ms | `file`                        |
|  5.8% |  8.1ms |   139 |  0.1ms |  0.3ms | `add_executable`              |

##### `cmake_determine_compiler_abi`

|     % |   Time | Count |   Mean |    Max | Child                               |
| ----: | -----: | ----: | -----: | -----: | ----------------------------------- |
| 75.2% | 88.8ms |     1 | 88.8ms | 88.8ms | `try_compile`                       |
| 12.1% | 14.3ms |     1 | 14.3ms | 14.3ms | `cmake_parse_implicit_link_info2`   |
|  5.6% |  6.6ms |     1 |  6.6ms |  6.6ms | `cmake_determine_linker_id`         |
|  4.8% |  5.7ms |     1 |  5.7ms |  5.7ms | `cmake_parse_implicit_include_info` |
|  0.4% |  0.5ms |     1 |  0.5ms |  0.5ms | `file`                              |

##### `check_c_source_runs`

|     % |   Time | Count |   Mean |    Max | Child                     |
| ----: | -----: | ----: | -----: | -----: | ------------------------- |
| 99.9% | 89.1ms |     1 | 89.1ms | 89.1ms | `cmake_check_source_runs` |
| <0.1% | 13.0µs |     1 | 13.0µs | 13.0µs | `unset`                   |
| <0.1% |  6.0µs |     1 |  6.0µs |  6.0µs | `set`                     |

##### `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|     % |  Time | Count |   Mean |   Max | Child      |
| ----: | ----: | ----: | -----: | ----: | ---------- |
| 63.6% | 2.2ms |   132 | 16.6µs | 0.5ms | `$<BOOL:>` |

##### `$<BOOL:>`

|     % |  Time | Count |  Mean |   Max | Child  |
| ----: | ----: | ----: | ----: | ----: | ------ |
| 49.3% | 1.1ms |   132 | 8.2µs | 0.4ms | `BOOL` |

##### `$<BUILD_INTERFACE:/src/curl/include>`

|     % |  Time | Count |  Mean |   Max | Child             |
| ----: | ----: | ----: | ----: | ----: | ----------------- |
| 42.8% | 0.7ms |   136 | 4.9µs | 0.2ms | `BUILD_INTERFACE` |

#### Longest instances

Instances of each span with the most time.

##### `configure`

|      % |  Time | Start | Thread      |
| -----: | ----: | ----: | ----------- |
| 100.0% | 9.65s |   0ms | `(unnamed)` |

##### `try_compile`

|    % |    Time | Start | Thread      | Attributes                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---: | ------: | ----: | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5% | 132.5ms | 8.09s | `(unnamed)` | `location=/src/curl/CMake/Macros.cmake:44, functionArgs=HAVE_BOOL_T ${PROJECT_BINARY_DIR} ${PROJECT_SOURCE_DIR}/CMake/CurlTests.c COMPILE_DEFINITIONS -DHAVE_BOOL_T ${CURL_TEST_DEFINES} ${CMAKE_REQUIRED_FLAGS} ${CMAKE_REQUIRED_DEFINITIONS} LINK_LIBRARIES ${CMAKE_REQUIRED_LIBRARIES} OUTPUT_VARIABLE CURL_TEST_OUTPUT`                                                                                                                                                |
| 1.4% | 127.5ms | 7.79s | `(unnamed)` | `location=/src/curl/CMake/Macros.cmake:44, functionArgs=HAVE_IOCTL_SIOCGIFADDR ${PROJECT_BINARY_DIR} ${PROJECT_SOURCE_DIR}/CMake/CurlTests.c COMPILE_DEFINITIONS -DHAVE_IOCTL_SIOCGIFADDR ${CURL_TEST_DEFINES} ${CMAKE_REQUIRED_FLAGS} ${CMAKE_REQUIRED_DEFINITIONS} LINK_LIBRARIES ${CMAKE_REQUIRED_LIBRARIES} OUTPUT_VARIABLE CURL_TEST_OUTPUT`                                                                                                                          |
| 1.2% | 104.3ms | 7.45s | `(unnamed)` | `location=/src/curl/CMake/Macros.cmake:44, functionArgs=HAVE_FCNTL_O_NONBLOCK ${PROJECT_BINARY_DIR} ${PROJECT_SOURCE_DIR}/CMake/CurlTests.c COMPILE_DEFINITIONS -DHAVE_FCNTL_O_NONBLOCK ${CURL_TEST_DEFINES} ${CMAKE_REQUIRED_FLAGS} ${CMAKE_REQUIRED_DEFINITIONS} LINK_LIBRARIES ${CMAKE_REQUIRED_LIBRARIES} OUTPUT_VARIABLE CURL_TEST_OUTPUT`                                                                                                                            |
| 1.1% |  99.1ms | 7.35s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:344, functionArgs=${result_var} SOURCE_FROM_VAR ${src} src_content COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CTS_ADD_LINK_OPTIONS} ${_CTS_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CTS_INCLUDE_DIRECTORIES} ${_CTS_LINK_DIRECTORIES} COPY_FILE ${bin}`                                                                                          |
| 1.1% |  98.9ms | 6.36s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckFunctionExists.cmake:144, functionArgs=HAVE_FCHMOD SOURCE_FROM_FILE ${_cfe_source} ${CMAKE_ROOT}/Modules/CheckFunctionExists.c COMPILE_DEFINITIONS -DCHECK_FUNCTION_EXISTS=fchmod ${CMAKE_REQUIRED_DEFINITIONS} ${_CFE_ADD_LINK_OPTIONS} ${_CFE_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSC_EXTRA_CMAKE_ARGUMENTS} ${_CFE_INCLUDE_DIRECTORIES} ${_CFE_LINK_DIRECTORIES}` |

##### `check_symbol_exists`

|    % |   Time |   Start | Thread      | Attributes                                                                                                             |
| ---: | -----: | ------: | ----------- | ---------------------------------------------------------------------------------------------------------------------- |
| 4.3% | 98.3ms | 647.3ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1072, functionArgs=DES_ecb_encrypt;openssl/des.h;HAVE_DES_ECB_ENCRYPT`              |
| 4.3% | 98.1ms |   5.47s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1706, functionArgs=getaddrinfo ${CURL_INCLUDES};stdlib.h;string.h HAVE_GETADDRINFO` |
| 4.0% | 91.3ms |   8.61s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1832, functionArgs=fseeko ${CURL_INCLUDES};stdio.h HAVE_FSEEKO`                     |
| 3.9% | 88.9ms |   4.50s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1690, functionArgs=sigsetjmp setjmp.h HAVE_SIGSETJMP`                               |
| 3.6% | 83.5ms |   5.82s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1711, functionArgs=getpeername ${CURL_INCLUDES} HAVE_GETPEERNAME`                   |

##### `__check_symbol_exists_impl`

|    % |   Time |   Start | Thread      | Attributes                                                                                                                                                                                                                                                                                                                |
| ---: | -----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.3% | 98.1ms | 647.4ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:99, functionArgs=CheckSymbolExists.c DES_ecb_encrypt openssl/des.h HAVE_DES_ECB_ENCRYPT`                                                                                                                                                             |
| 4.3% | 97.9ms |   5.47s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:99, functionArgs=CheckSymbolExists.c getaddrinfo sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/ip.h;netinet/tcp.h;netinet/udp.h;unistd.h;stdlib.h;string.h HAVE_GETADDRINFO` |
| 4.0% | 91.1ms |   8.61s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:99, functionArgs=CheckSymbolExists.c fseeko sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/ip.h;netinet/tcp.h;netinet/udp.h;unistd.h;stdio.h HAVE_FSEEKO`                     |
| 3.9% | 88.3ms |   4.50s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:99, functionArgs=CheckSymbolExists.c sigsetjmp setjmp.h HAVE_SIGSETJMP`                                                                                                                                                                              |
| 3.6% | 83.2ms |   5.82s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:99, functionArgs=CheckSymbolExists.c getpeername sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/ip.h;netinet/tcp.h;netinet/udp.h;unistd.h HAVE_GETPEERNAME`                   |

##### `check_function_exists`

|    % |   Time | Start | Thread      | Attributes                                                                                |
| ---: | -----: | ----: | ----------- | ----------------------------------------------------------------------------------------- |
| 5.7% | 99.6ms | 6.36s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1729, functionArgs=fchmod HAVE_FCHMOD`                 |
| 5.5% | 95.6ms | 6.53s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1731, functionArgs=if_nametoindex HAVE_IF_NAMETOINDEX` |
| 5.5% | 94.9ms | 4.70s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1693, functionArgs=getpwuid_r HAVE_GETPWUID_R`         |
| 5.2% | 91.0ms | 4.35s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1687, functionArgs=utimes HAVE_UTIMES`                 |
| 5.2% | 90.1ms | 6.63s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1732, functionArgs=realpath HAVE_REALPATH`             |

##### `curl_internal_test`

|    % |    Time | Start | Thread      | Attributes                                                                   |
| ---: | ------: | ----: | ----------- | ---------------------------------------------------------------------------- |
| 9.1% | 132.6ms | 8.09s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1787, functionArgs=${_curl_test}`         |
| 8.7% | 127.6ms | 7.79s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1787, functionArgs=${_curl_test}`         |
| 7.1% | 104.4ms | 7.45s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1787, functionArgs=${_curl_test}`         |
| 6.0% |  87.4ms | 8.22s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1787, functionArgs=${_curl_test}`         |
| 5.9% |  86.4ms | 8.46s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1818, functionArgs=HAVE_FILE_OFFSET_BITS` |

##### `check_include_file`

|    % |   Time | Start | Thread      | Attributes                                                                                                 |
| ---: | -----: | ----: | ----------- | ---------------------------------------------------------------------------------------------------------- |
| 7.0% | 97.5ms | 2.91s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:458, functionArgs=stdint.h HAVE_STDINT_H` |
| 6.6% | 91.9ms | 1.13s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1586, functionArgs=sys/param.h HAVE_SYS_PARAM_H`                        |
| 5.7% | 78.5ms | 2.31s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1608, functionArgs=poll.h HAVE_POLL_H`                                  |
| 5.4% | 75.1ms | 1.06s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1585, functionArgs=sys/ioctl.h HAVE_SYS_IOCTL_H`                        |
| 5.3% | 72.7ms | 1.84s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1600, functionArgs=locale.h HAVE_LOCALE_H`                              |

##### `check_type_size`

|     % |    Time | Start | Thread      | Attributes                                                                                |
| ----: | ------: | ----: | ----------- | ----------------------------------------------------------------------------------------- |
| 21.5% | 206.5ms | 2.91s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1638, functionArgs=size_t SIZEOF_SIZE_T`               |
| 10.7% | 103.0ms | 7.35s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1766, functionArgs=sa_family_t SIZEOF_SA_FAMILY_T`     |
|  9.6% |  92.1ms | 8.77s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1845, functionArgs=curl_socket_t SIZEOF_CURL_SOCKET_T` |
|  8.3% |  79.6ms | 3.12s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1639, functionArgs=ssize_t SIZEOF_SSIZE_T`             |
|  7.6% |  72.7ms | 3.33s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1643, functionArgs=time_t SIZEOF_TIME_T`               |

##### `__check_type_size_impl`

|     % |    Time | Start | Thread      | Attributes                                                                                                                                                                                                                   |
| ----: | ------: | ----: | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 12.7% | 102.1ms | 7.35s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:476, functionArgs=${TYPE} ${VARIABLE} ${_CHECK_TYPE_SIZE_RESULT_VARIABLE} ${_map_file} ${_CHECK_TYPE_SIZE_BUILTIN_TYPES_ONLY} ${_CHECK_TYPE_SIZE_LANGUAGE}` |
| 11.4% |  91.8ms | 8.77s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:476, functionArgs=${TYPE} ${VARIABLE} ${_CHECK_TYPE_SIZE_RESULT_VARIABLE} ${_map_file} ${_CHECK_TYPE_SIZE_BUILTIN_TYPES_ONLY} ${_CHECK_TYPE_SIZE_LANGUAGE}` |
|  9.9% |  79.3ms | 3.12s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:476, functionArgs=${TYPE} ${VARIABLE} ${_CHECK_TYPE_SIZE_RESULT_VARIABLE} ${_map_file} ${_CHECK_TYPE_SIZE_BUILTIN_TYPES_ONLY} ${_CHECK_TYPE_SIZE_LANGUAGE}` |
|  9.0% |  72.4ms | 3.33s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:476, functionArgs=${TYPE} ${VARIABLE} ${_CHECK_TYPE_SIZE_RESULT_VARIABLE} ${_map_file} ${_CHECK_TYPE_SIZE_BUILTIN_TYPES_ONLY} ${_CHECK_TYPE_SIZE_LANGUAGE}` |
|  9.0% |  72.1ms | 9.19s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:476, functionArgs=${TYPE} ${VARIABLE} ${_CHECK_TYPE_SIZE_RESULT_VARIABLE} ${_map_file} ${_CHECK_TYPE_SIZE_BUILTIN_TYPES_ONLY} ${_CHECK_TYPE_SIZE_LANGUAGE}` |

##### `check_include_file_concat_curl`

|     % |   Time | Start | Thread      | Attributes                                                                            |
| ----: | -----: | ----: | ----------- | ------------------------------------------------------------------------------------- |
| 10.5% | 82.1ms | 2.76s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1616, functionArgs=unistd.h HAVE_UNISTD_H`         |
| 10.5% | 81.8ms | 2.12s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1605, functionArgs=netinet/ip.h HAVE_NETINET_IP_H` |
|  9.9% | 77.3ms | 1.56s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1595, functionArgs=arpa/inet.h HAVE_ARPA_INET_H`   |
|  8.5% | 66.4ms | 1.71s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1597, functionArgs=ifaddrs.h HAVE_IFADDRS_H`       |
|  8.5% | 66.1ms | 1.35s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1589, functionArgs=sys/select.h HAVE_SYS_SELECT_H` |

##### `check_include_files`

|     % |   Time | Start | Thread      | Attributes                                                                                               |
| ----: | -----: | ----: | ----------- | -------------------------------------------------------------------------------------------------------- |
| 10.5% | 82.1ms | 2.76s | `(unnamed)` | `location=/src/curl/CMake/Macros.cmake:31, functionArgs=${CURL_INCLUDES};unistd.h HAVE_UNISTD_H`         |
| 10.5% | 81.8ms | 2.12s | `(unnamed)` | `location=/src/curl/CMake/Macros.cmake:31, functionArgs=${CURL_INCLUDES};netinet/ip.h HAVE_NETINET_IP_H` |
|  9.9% | 77.2ms | 1.56s | `(unnamed)` | `location=/src/curl/CMake/Macros.cmake:31, functionArgs=${CURL_INCLUDES};arpa/inet.h HAVE_ARPA_INET_H`   |
|  8.5% | 66.3ms | 1.71s | `(unnamed)` | `location=/src/curl/CMake/Macros.cmake:31, functionArgs=${CURL_INCLUDES};ifaddrs.h HAVE_IFADDRS_H`       |
|  8.5% | 66.0ms | 1.35s | `(unnamed)` | `location=/src/curl/CMake/Macros.cmake:31, functionArgs=${CURL_INCLUDES};sys/select.h HAVE_SYS_SELECT_H` |

##### `generate`

|      % |    Time | Start | Thread      |
| -----: | ------: | ----: | ----------- |
| 100.0% | 609.2ms | 9.65s | `(unnamed)` |

##### `cmake_check_source_compiles`

|     % |   Time |   Start | Thread      | Attributes                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----: | -----: | ------: | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 17.6% | 78.9ms |   9.26s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckCSourceCompiles.cmake:103, functionArgs=C #undef inline   #ifdef _MSC_VER   #include <winsock2.h>   #endif   #ifndef _WIN32   #include <sys/time.h>   #endif   #include <time.h>   int main(void)   {     struct timeval ts;     ts.tv_sec  = 0;     ts.tv_usec = 0;     (void)ts;     return 0;   } HAVE_STRUCT_TIMEVAL `                                                                          |
| 15.3% | 68.7ms | 411.5ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSourceCompiles.cmake:212, functionArgs=${_lang} ${_source} ${_var} ${ARGN}`                                                                                                                                                                                                                                                                                                                         |
| 15.0% | 67.1ms | 229.8ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckCSourceCompiles.cmake:103, functionArgs=C #include <pthread.h>  static void* test_func(void* data) {   return data; }  int main(void) {   pthread_t thread;   pthread_create(&thread, NULL, test_func, NULL);   pthread_detach(thread);   pthread_cancel(thread);   pthread_join(thread, NULL);   pthread_atfork(NULL, NULL, NULL);   pthread_exit(NULL);    return 0; }  CMAKE_HAVE_LIBC_PTHREAD ` |
| 14.5% | 64.9ms |   9.34s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckCSourceCompiles.cmake:103, functionArgs=C #undef inline     #ifndef _WIN32     #include <sys/socket.h>     #include <sys/time.h>     #endif       #include <netdb.h>     int main(void)     {     #ifndef h_errno       #error force compilation error     #endif       return 0;     } HAVE_H_ERRNO `                                                                                              |
| 14.0% | 62.5ms |   9.41s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckCSourceCompiles.cmake:103, functionArgs=C #undef inline       #include <sys/types.h>     #include <sys/time.h>     #include <time.h>     int main(void)     {       struct timespec ts;       (void)clock_gettime(CLOCK_MONOTONIC_RAW, &ts);       return 0;     } HAVE_CLOCK_GETTIME_MONOTONIC_RAW `                                                                                               |

##### `include`

|     % |    Time |   Start | Thread      | Attributes                                                                                                                                                                                                                   |
| ----: | ------: | ------: | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 75.6% | 283.0ms |   9.18s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1881, functionArgs=CMake/OtherTests.cmake`                                                                                                                                                |
|  4.1% |  15.5ms |   9.63s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:2504, functionArgs=CPack`                                                                                                                                                                 |
|  1.9% |   7.1ms | 199.0ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/Internal/CMakeCLinkerInformation.cmake:28, functionArgs=Platform/Linker/${CMAKE_EFFECTIVE_SYSTEM_NAME}-${CMAKE_C_COMPILER_LINKER_ID}-C OPTIONAL RESULT_VARIABLE _INCLUDED_FILE` |
|  1.8% |   6.7ms |   9.47s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1970, functionArgs=GNUInstallDirs`                                                                                                                                                        |
|  1.0% |   3.9ms | 207.3ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:324, functionArgs=PickyWarnings`                                                                                                                                                          |

##### `check_c_source_compiles`

|     % |   Time |   Start | Thread      | Attributes                                                                                                                                                                                                                                                                                                                                        |
| ----: | -----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 28.9% | 78.9ms |   9.26s | `(unnamed)` | `location=/src/curl/CMake/OtherTests.cmake:54, functionArgs=${_source_epilogue}   #ifdef _MSC_VER   #include <winsock2.h>   #endif   #ifndef _WIN32   #include <sys/time.h>   #endif   #include <time.h>   int main(void)   {     struct timeval ts;     ts.tv_sec  = 0;     ts.tv_usec = 0;     (void)ts;     return 0;   } HAVE_STRUCT_TIMEVAL` |
| 24.5% | 67.1ms | 229.8ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/FindThreads.cmake:160, functionArgs=${PTHREAD_C_CXX_TEST_SOURCE} CMAKE_HAVE_LIBC_PTHREAD`                                                                                                                                                                                                            |
| 23.7% | 64.9ms |   9.34s | `(unnamed)` | `location=/src/curl/CMake/OtherTests.cmake:101, functionArgs=${_source_epilogue}     int main(void)     {     #ifndef h_errno       #error force compilation error     #endif       return 0;     } HAVE_H_ERRNO`                                                                                                                                 |
| 22.9% | 62.5ms |   9.41s | `(unnamed)` | `location=/src/curl/CMake/OtherTests.cmake:140, functionArgs=${_source_epilogue}     #include <sys/time.h>     #include <time.h>     int main(void)     {       struct timespec ts;       (void)clock_gettime(CLOCK_MONOTONIC_RAW, &ts);       return 0;     } HAVE_CLOCK_GETTIME_MONOTONIC_RAW`                                                  |

##### `find_package`

|     % |   Time |   Start | Thread      | Attributes                                                                    |
| ----: | -----: | ------: | ----------- | ----------------------------------------------------------------------------- |
| 28.6% | 70.0ms | 228.8ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:638, functionArgs=Threads`                 |
| 12.0% | 29.4ms | 481.2ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:827, functionArgs=OpenSSL REQUIRED`        |
|  9.5% | 23.4ms | 833.2ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1163, functionArgs=NGHTTP2 MODULE`         |
|  9.5% | 23.1ms | 888.3ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1342, functionArgs=Libpsl MODULE REQUIRED` |
|  7.2% | 17.5ms | 856.8ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1261, functionArgs=LDAP MODULE`            |

##### `project`

|      % |    Time | Start | Thread      | Attributes                                                                                         |
| -----: | ------: | ----: | ----------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 201.8ms | 5.0ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:65, functionArgs=CURL VERSION ${_curl_version_sem} LANGUAGES C` |

##### `curl_openssl_check_exists`

|     % |   Time |   Start | Thread      | Attributes                                                                                                |
| ----: | -----: | ------: | ----------- | --------------------------------------------------------------------------------------------------------- |
| 53.0% | 98.7ms | 647.0ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1109, functionArgs=DES_ecb_encrypt openssl/des.h HAVE_DES_ECB_ENCRYPT` |
| 47.0% | 87.3ms | 745.7ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1112, functionArgs=SSL_set0_wbio HAVE_SSL_SET0_WBIO`                   |

##### `check_struct_has_member`

|     % |   Time |   Start | Thread      | Attributes                                                                                                                           |
| ----: | -----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 39.4% | 68.9ms | 411.4ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:692, functionArgs=struct sockaddr_in6 sin6_addr netinet/in.h HAVE_SOCKADDR_IN6_SIN6_ADDR`         |
| 35.0% | 61.2ms | 350.2ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:691, functionArgs=struct sockaddr_in6 sin6_scope_id netinet/in.h HAVE_SOCKADDR_IN6_SIN6_SCOPE_ID` |
| 25.6% | 44.8ms | 922.5ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1441, functionArgs=struct sockaddr_un sun_path sys/un.h USE_UNIX_SOCKETS`                         |

##### `check_source_compiles`

|     % |   Time |   Start | Thread      | Attributes                                                                                                                                                       |
| ----: | -----: | ------: | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 39.4% | 68.7ms | 411.5ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckStructHasMember.cmake:161, functionArgs=C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} HAVE_SOCKADDR_IN6_SIN6_ADDR`     |
| 35.0% | 61.0ms | 350.4ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckStructHasMember.cmake:161, functionArgs=C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} HAVE_SOCKADDR_IN6_SIN6_SCOPE_ID` |
| 25.6% | 44.7ms | 922.6ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckStructHasMember.cmake:161, functionArgs=C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} USE_UNIX_SOCKETS`                |

##### `add_subdirectory`

|     % |   Time | Start | Thread      | Attributes                                                             |
| ----: | -----: | ----: | ----------- | ---------------------------------------------------------------------- |
| 43.2% | 60.3ms | 9.47s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1987, functionArgs=docs`            |
| 40.3% | 56.3ms | 9.48s | `(unnamed)` | `location=/src/curl/docs/CMakeLists.txt:26, functionArgs=libcurl`      |
| 33.8% | 47.2ms | 9.55s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:2000, functionArgs=docs/examples`   |
| 32.1% | 44.8ms | 9.49s | `(unnamed)` | `location=/src/curl/docs/libcurl/CMakeLists.txt:87, functionArgs=opts` |
| 15.6% | 21.8ms | 9.59s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:2004, functionArgs=tests`           |

##### `cmake_determine_compiler_abi`

|      % |    Time |  Start | Thread      | Attributes                                                                                                                          |
| -----: | ------: | -----: | ----------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 118.1ms | 74.8ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CMakeTestCCompiler.cmake:26, functionArgs=C ${CMAKE_ROOT}/Modules/CMakeCCompilerABI.c` |

##### `execute_process`

|     % |   Time |   Start | Thread      | Attributes                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ----: | -----: | ------: | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 30.3% | 31.7ms |  22.9ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CMakeDetermineCompilerId.cmake:983, functionArgs=COMMAND ${CMAKE_${lang}_COMPILER} ${CMAKE_${lang}_COMPILER_ID_ARG1} ${userflags} ${testflags} ${CMAKE_${lang}_COMPILER_ID_FLAGS_ALWAYS} ${src} WORKING_DIRECTORY ${CMAKE_${lang}_COMPILER_ID_DIR} OUTPUT_VARIABLE CMAKE_${lang}_COMPILER_ID_OUTPUT ERROR_VARIABLE CMAKE_${lang}_COMPILER_ID_OUTPUT RESULT_VARIABLE CMAKE_${lang}_COMPILER_ID_RESULT` |
|  8.9% |  9.3ms | 213.1ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/FindPerl.cmake:103, functionArgs=COMMAND ${PERL_EXECUTABLE} -V:version OUTPUT_VARIABLE PERL_VERSION_OUTPUT_VARIABLE RESULT_VARIABLE PERL_VERSION_RESULT_VARIABLE ERROR_QUIET OUTPUT_STRIP_TRAILING_WHITESPACE`                                                                                                                                                                                        |
|  5.8% |  6.1ms | 186.1ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/Internal/CMakeDetermineLinkerId.cmake:28, functionArgs=COMMAND ${linker} ${flags} OUTPUT_VARIABLE linker_desc ERROR_VARIABLE linker_desc OUTPUT_STRIP_TRAILING_WHITESPACE ERROR_STRIP_TRAILING_WHITESPACE COMMAND_ERROR_IS_FATAL NONE RESULT_VARIABLE _res`                                                                                                                                           |
|  4.3% |  4.5ms | 201.3ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/Platform/Linker/GNU.cmake:25, functionArgs=COMMAND ${__linker} ${__linker_options} --push-state --pop-state OUTPUT_VARIABLE __linker_log ERROR_VARIABLE __linker_log COMMAND_ERROR_IS_FATAL NONE`                                                                                                                                                                                                     |
|  3.0% |  3.1ms | 866.9ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:1226, functionArgs=COMMAND ${PKG_CONFIG_EXECUTABLE} ${PKG_CONFIG_ARGN} ${_pkg_check_modules_exist_query} OUTPUT_VARIABLE _pkgconfig_module_version RESULT_VARIABLE _pkgconfig_retval ERROR_VARIABLE _pkgconfig_error OUTPUT_STRIP_TRAILING_WHITESPACE ERROR_STRIP_TRAILING_WHITESPACE`                                                                                            |

##### `check_c_source_runs`

|      % |   Time | Start | Thread      | Attributes                                                                                                                                                                                                      |
| -----: | -----: | ----: | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 89.1ms | 8.86s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1852, functionArgs=     int main(int argc, char *argv[])     {       (void)argc;       argv[0][0] = ' ';       return (argv[0][0] == ' ') ? 0 : 1;     } HAVE_WRITABLE_ARGV` |

##### `try_run`

|      % |   Time | Start | Thread      | Attributes                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| -----: | -----: | ----: | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 88.1ms | 8.86s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/Internal/CheckSourceRuns.cmake:76, functionArgs=${_var}_EXITCODE ${_var}_COMPILED SOURCE_FROM_VAR src.${_SRC_EXT} _source COMPILE_DEFINITIONS -D${_var} ${CMAKE_REQUIRED_DEFINITIONS} ${_CSR_ADD_LINK_OPTIONS} ${_CSR_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSR_EXTRA_CMAKE_ARGUMENTS} -DCMAKE_SKIP_RPATH:BOOL=${CMAKE_SKIP_RPATH} ${_CSR_INCLUDE_DIRECTORIES} ${_CSR_LINK_DIRECTORIES}` |

##### `libcurl_shared`

|     % |   Time | Start | Thread      |
| ----: | -----: | ----: | ----------- |
| 14.0% |  0.5ms | 9.70s | `(unnamed)` |
|  9.1% |  0.3ms | 9.68s | `(unnamed)` |
|  8.4% |  0.3ms | 9.75s | `(unnamed)` |
|  1.4% |  0.1ms | 9.70s | `(unnamed)` |
|  1.3% | 49.0µs | 9.70s | `(unnamed)` |

##### `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|     % |  Time |  Start | Thread      |
| ----: | ----: | -----: | ----------- |
| 13.6% | 0.5ms |  9.89s | `(unnamed)` |
|  3.1% | 0.1ms | 10.10s | `(unnamed)` |
|  1.7% | 0.1ms | 10.13s | `(unnamed)` |
|  1.6% | 0.1ms | 10.04s | `(unnamed)` |
|  1.5% | 0.1ms | 10.13s | `(unnamed)` |

##### `Threads::Threads`

|     % |   Time | Start | Thread      |
| ----: | -----: | ----: | ----------- |
| 13.3% |  0.4ms | 9.69s | `(unnamed)` |
|  9.9% |  0.3ms | 9.69s | `(unnamed)` |
|  1.1% | 36.0µs | 9.75s | `(unnamed)` |
|  1.1% | 34.0µs | 9.70s | `(unnamed)` |
|  1.0% | 32.0µs | 9.75s | `(unnamed)` |

##### `(unnamed)`

|     % |   Time |  Start | Thread      |
| ----: | -----: | -----: | ----------- |
| 13.5% |  0.3ms |  9.96s | `(unnamed)` |
|  1.8% | 44.0µs |  9.97s | `(unnamed)` |
|  1.6% | 38.0µs | 10.00s | `(unnamed)` |
|  1.4% | 34.0µs |  9.86s | `(unnamed)` |
|  1.2% | 28.0µs | 10.20s | `(unnamed)` |

##### `$<BOOL:>`

|     % |   Time |  Start | Thread      |
| ----: | -----: | -----: | ----------- |
| 20.9% |  0.5ms |  9.89s | `(unnamed)` |
|  2.1% | 46.0µs |  9.95s | `(unnamed)` |
|  2.0% | 43.0µs | 10.08s | `(unnamed)` |
|  2.0% | 43.0µs | 10.13s | `(unnamed)` |
|  1.9% | 42.0µs |  9.99s | `(unnamed)` |

##### `$<BUILD_INTERFACE:/src/curl/include>`

|     % |   Time |  Start | Thread      |
| ----: | -----: | -----: | ----------- |
| 10.2% |  0.2ms | 10.11s | `(unnamed)` |
|  3.4% |  0.1ms | 10.06s | `(unnamed)` |
|  2.9% | 46.0µs |  9.87s | `(unnamed)` |
|  2.6% | 41.0µs | 10.01s | `(unnamed)` |
|  2.6% | 41.0µs | 10.07s | `(unnamed)` |

##### `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|     % |   Time | Start | Thread      |
| ----: | -----: | ----: | ----------- |
| 30.9% |  0.5ms | 9.66s | `(unnamed)` |
| 26.4% |  0.4ms | 9.66s | `(unnamed)` |
|  5.0% |  0.1ms | 9.66s | `(unnamed)` |
|  1.4% | 21.0µs | 9.66s | `(unnamed)` |
|  1.2% | 18.0µs | 9.66s | `(unnamed)` |

##### `TRUE`

|    % |   Time |  Start | Thread      |
| ---: | -----: | -----: | ----------- |
| 6.4% |  0.1ms |  9.77s | `(unnamed)` |
| 2.8% | 32.0µs | 10.24s | `(unnamed)` |
| 2.4% | 28.0µs |  9.78s | `(unnamed)` |
| 2.1% | 24.0µs |  9.78s | `(unnamed)` |
| 1.5% | 17.0µs |  9.78s | `(unnamed)` |

##### `BOOL`

|     % |   Time |  Start | Thread      |
| ----: | -----: | -----: | ----------- |
| 41.5% |  0.4ms |  9.89s | `(unnamed)` |
|  2.5% | 27.0µs | 10.03s | `(unnamed)` |
|  1.7% | 18.0µs |  9.88s | `(unnamed)` |
|  1.2% | 13.0µs | 10.13s | `(unnamed)` |
|  1.1% | 12.0µs | 10.11s | `(unnamed)` |

##### `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>`

|    % |   Time |  Start | Thread      |
| ---: | -----: | -----: | ----------- |
| 8.9% |  0.1ms | 10.14s | `(unnamed)` |
| 7.5% |  0.1ms |  9.88s | `(unnamed)` |
| 3.5% | 32.0µs | 10.03s | `(unnamed)` |
| 3.1% | 28.0µs |  9.94s | `(unnamed)` |
| 2.0% | 18.0µs | 10.11s | `(unnamed)` |

##### `OpenSSL::Crypto`

|     % |  Time | Start | Thread      |
| ----: | ----: | ----: | ----------- |
| 70.0% | 0.6ms | 9.68s | `(unnamed)` |
|  0.6% | 5.0µs | 9.68s | `(unnamed)` |
|  0.6% | 5.0µs | 9.75s | `(unnamed)` |
|  0.6% | 5.0µs | 9.75s | `(unnamed)` |
|  0.6% | 5.0µs | 9.77s | `(unnamed)` |

##### `BUILD_INTERFACE`

|     % |   Time |  Start | Thread      |
| ----: | -----: | -----: | ----------- |
| 23.0% |  0.2ms | 10.11s | `(unnamed)` |
|  5.5% | 37.0µs | 10.07s | `(unnamed)` |
|  3.1% | 21.0µs |  9.97s | `(unnamed)` |
|  1.2% |  8.0µs | 10.13s | `(unnamed)` |
|  1.2% |  8.0µs | 10.13s | `(unnamed)` |

##### `$<INSTALL_INTERFACE:include>`

|     % |   Time |  Start | Thread      |
| ----: | -----: | -----: | ----------- |
| 11.5% |  0.1ms | 10.13s | `(unnamed)` |
|  6.8% | 41.0µs | 10.20s | `(unnamed)` |
|  5.9% | 36.0µs |  9.98s | `(unnamed)` |
|  4.3% | 26.0µs |  9.87s | `(unnamed)` |
|  3.5% | 21.0µs |  9.85s | `(unnamed)` |

##### `/src/curl/build/CMakeFiles/curl-ca-firefox`

|     % |  Time | Start | Thread      |
| ----: | ----: | ----: | ----------- |
| 99.3% | 0.4ms | 9.71s | `(unnamed)` |
|  0.7% | 3.0µs | 9.78s | `(unnamed)` |

##### `ZLIB::ZLIB`

|     % |   Time | Start | Thread      |
| ----: | -----: | ----: | ----------- |
| 17.8% |  0.1ms | 9.74s | `(unnamed)` |
| 11.5% | 39.0µs | 9.69s | `(unnamed)` |
|  9.2% | 31.0µs | 9.75s | `(unnamed)` |
|  1.5% |  5.0µs | 9.68s | `(unnamed)` |
|  1.5% |  5.0µs | 9.77s | `(unnamed)` |

##### `CURL::nghttp2`

|     % |   Time | Start | Thread      |
| ----: | -----: | ----: | ----------- |
| 16.9% |  0.1ms | 9.68s | `(unnamed)` |
| 16.9% |  0.1ms | 9.76s | `(unnamed)` |
|  4.1% | 13.0µs | 9.77s | `(unnamed)` |
|  1.6% |  5.0µs | 9.68s | `(unnamed)` |
|  1.6% |  5.0µs | 9.68s | `(unnamed)` |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                    |
| ----: | ----: | ----------------------- |
| 23.6% | 7,664 | `if`                    |
| 17.5% | 5,669 | `set`                   |
|  8.2% | 2,650 | `string`                |
|  7.7% | 2,499 | `list`                  |
|  4.3% | 1,383 | `unset`                 |
|  3.2% | 1,028 | `Threads::Threads`      |
|  3.0% |   960 | `libcurl_shared`        |
|  2.2% |   711 | `(unnamed)`             |
|  1.7% |   552 | `math`                  |
|  1.5% |   471 | `TRUE`                  |
|  1.2% |   380 | `foreach`               |
|  1.0% |   330 | `message`               |
|  0.7% |   241 | `file`                  |
|  0.7% |   220 | `macro`                 |
|  0.6% |   208 | `_pkgconfig_unset`      |
|  0.6% |   206 | `include`               |
|  0.6% |   191 | `function`              |
|  0.5% |   158 | `set_target_properties` |
|  0.5% |   156 | `cmake_path`            |
|  0.4% |   144 | `add_dependencies`      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|    % | Count | Span                                                                |
| ---: | ----: | ------------------------------------------------------------------- |
| 3.2% | 1,028 | `Threads::Threads`                                                  |
| 3.0% |   960 | `libcurl_shared`                                                    |
| 2.2% |   711 | `(unnamed)`                                                         |
| 1.5% |   471 | `TRUE`                                                              |
| 0.4% |   140 | `try_compile`                                                       |
| 0.4% |   136 | `$<BUILD_INTERFACE:/src/curl/include>`                              |
| 0.4% |   136 | `$<INSTALL_INTERFACE:include>`                                      |
| 0.4% |   136 | `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>` |
| 0.4% |   136 | `BUILD_INTERFACE`                                                   |
| 0.4% |   132 | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                                   |
| 0.4% |   132 | `$<BOOL:>`                                                          |
| 0.4% |   132 | `BOOL`                                                              |
| 0.4% |   132 | `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                    |
| 0.4% |   119 | `OpenSSL::Crypto`                                                   |
| 0.3% |    97 | `ZLIB::ZLIB`                                                        |
| 0.3% |    95 | `CURL::OpenSSL_Crypto`                                              |
| 0.3% |    95 | `CURL::ZLIB`                                                        |
| 0.3% |    95 | `CURL::libpsl`                                                      |
| 0.3% |    95 | `CURL::nghttp2`                                                     |
| 0.3% |    95 | `OpenSSL::SSL`                                                      |

##### Script

|     % | Count | Span                                    |
| ----: | ----: | --------------------------------------- |
| 23.6% | 7,664 | `if`                                    |
| 17.5% | 5,669 | `set`                                   |
|  8.2% | 2,650 | `string`                                |
|  7.7% | 2,499 | `list`                                  |
|  4.3% | 1,383 | `unset`                                 |
|  1.7% |   552 | `math`                                  |
|  1.2% |   380 | `foreach`                               |
|  1.0% |   330 | `message`                               |
|  0.7% |   220 | `macro`                                 |
|  0.6% |   208 | `_pkgconfig_unset`                      |
|  0.6% |   206 | `include`                               |
|  0.6% |   191 | `function`                              |
|  0.5% |   158 | `set_target_properties`                 |
|  0.5% |   156 | `cmake_path`                            |
|  0.4% |   144 | `add_dependencies`                      |
|  0.4% |   142 | `mark_as_advanced`                      |
|  0.4% |   142 | `target_link_libraries`                 |
|  0.4% |   139 | `add_executable`                        |
|  0.4% |   139 | `target_compile_definitions`            |
|  0.4% |   117 | `cmake_check_common_init_compile_flags` |

##### Other

|    % | Count | Span              |
| ---: | ----: | ----------------- |
| 0.2% |    49 | `execute_process` |
