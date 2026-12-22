# Trace

Recorded 32,427 events over 9.64s.

| Category    |     % |    Time |  Count |
| ----------- | ----: | ------: | -----: |
| Compilation | 94.6% |   9.12s |  6,456 |
| Script      |  4.0% | 383.5ms | 25,602 |
| Other       |  1.0% | 100.4ms |     49 |
| I/O         |  0.4% |  39.4ms |    320 |

## Threads

Threads with the most time in spans.

|      % |  Time |  Count | Thread      |
| -----: | ----: | -----: | ----------- |
| 100.0% | 9.64s | 32,427 | `(unnamed)` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |    Mean |     Max | Span                              |
| ----: | ------: | ----: | ------: | ------: | --------------------------------- |
| 90.0% |   8.68s |   141 |  61.6ms | 131.3ms | `try_compile`                     |
|  3.7% | 356.8ms |     1 | 356.8ms | 356.8ms | `generate`                        |
|  1.0% | 100.4ms |    49 |   2.0ms |  34.9ms | `execute_process`                 |
|  0.5% |  51.5ms |   206 |   0.3ms |   4.6ms | `include`                         |
|  0.5% |  49.6ms | 7,664 |   6.5µs |   0.7ms | `if`                              |
|  0.5% |  47.9ms |     1 |  47.9ms |  47.9ms | `try_run`                         |
|  0.3% |  30.7ms | 5,665 |   5.4µs |   0.4ms | `set`                             |
|  0.3% |  25.7ms |   243 |   0.1ms |   2.6ms | `file`                            |
|  0.3% |  25.4ms | 2,616 |   9.7µs |   4.4ms | `string`                          |
|  0.3% |  24.6ms |    19 |   1.3ms |   3.5ms | `find_package`                    |
|  0.3% |  24.3ms | 2,499 |   9.7µs |   1.5ms | `list`                            |
|  0.2% |  18.6ms |    16 |   1.2ms |   8.2ms | `add_subdirectory`                |
|  0.1% |  14.4ms |     1 |  14.4ms |  14.4ms | `configure`                       |
|  0.1% |   9.8ms |     2 |   4.9ms |   7.8ms | `curl_add_manual_pages`           |
|  0.1% |   7.9ms |    19 |   0.4ms |   2.2ms | `find_library`                    |
|  0.1% |   7.1ms | 1,383 |   5.2µs |   0.1ms | `unset`                           |
|  0.1% |   6.8ms |   139 |  48.8µs |   0.2ms | `add_executable`                  |
|  0.1% |   6.8ms |     1 |   6.8ms |   6.8ms | `cmake_parse_implicit_link_info2` |
|  0.1% |   6.5ms |   332 |  19.7µs |   0.1ms | `message`                         |
|  0.1% |   5.4ms |    34 |   0.2ms |   0.4ms | `__check_symbol_exists_impl`      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time | Count |    Mean |     Max | Span                                                                |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------------------------------- |
| 90.0% |   8.68s |   141 |  61.6ms | 131.3ms | `try_compile`                                                       |
|  3.7% | 356.8ms |     1 | 356.8ms | 356.8ms | `generate`                                                          |
|  0.5% |  47.9ms |     1 |  47.9ms |  47.9ms | `try_run`                                                           |
|  0.1% |  14.4ms |     1 |  14.4ms |  14.4ms | `configure`                                                         |
| <0.1% |   2.7ms | 1,028 |   2.6µs |   0.2ms | `Threads::Threads`                                                  |
| <0.1% |   2.5ms |   960 |   2.6µs |   0.1ms | `libcurl_shared`                                                    |
| <0.1% |   2.1ms |   711 |   3.0µs |   0.2ms | `(unnamed)`                                                         |
| <0.1% |   1.0ms |   469 |   2.2µs |  17.0µs | `TRUE`                                                              |
| <0.1% |   0.9ms |   132 |   6.6µs |  28.0µs | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                                   |
| <0.1% |   0.8ms |   132 |   6.4µs |  23.0µs | `$<BOOL:>`                                                          |
| <0.1% |   0.8ms |   136 |   5.6µs |  29.0µs | `$<BUILD_INTERFACE:/src/curl/include>`                              |
| <0.1% |   0.7ms |   132 |   5.3µs |   0.2ms | `BOOL`                                                              |
| <0.1% |   0.7ms |   136 |   4.9µs |  35.0µs | `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>` |
| <0.1% |   0.5ms |   136 |   3.8µs |  32.0µs | `BUILD_INTERFACE`                                                   |
| <0.1% |   0.5ms |   132 |   3.8µs |   0.1ms | `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                    |
| <0.1% |   0.4ms |   136 |   3.3µs |  34.0µs | `$<INSTALL_INTERFACE:include>`                                      |
| <0.1% |   0.3ms |    77 |   4.4µs |   0.1ms | `/usr/include`                                                      |
| <0.1% |   0.3ms |    97 |   3.4µs |   0.1ms | `ZLIB::ZLIB`                                                        |
| <0.1% |   0.3ms |   119 |   2.7µs |  15.0µs | `OpenSSL::Crypto`                                                   |
| <0.1% |   0.3ms |    95 |   3.1µs |   0.1ms | `CURL::OpenSSL_Crypto`                                              |

##### Script

|     % |   Time | Count |   Mean |    Max | Span                                    |
| ----: | -----: | ----: | -----: | -----: | --------------------------------------- |
|  0.5% | 51.5ms |   206 |  0.3ms |  4.6ms | `include`                               |
|  0.5% | 49.6ms | 7,664 |  6.5µs |  0.7ms | `if`                                    |
|  0.3% | 30.7ms | 5,665 |  5.4µs |  0.4ms | `set`                                   |
|  0.3% | 25.4ms | 2,616 |  9.7µs |  4.4ms | `string`                                |
|  0.3% | 24.6ms |    19 |  1.3ms |  3.5ms | `find_package`                          |
|  0.3% | 24.3ms | 2,499 |  9.7µs |  1.5ms | `list`                                  |
|  0.2% | 18.6ms |    16 |  1.2ms |  8.2ms | `add_subdirectory`                      |
|  0.1% |  9.8ms |     2 |  4.9ms |  7.8ms | `curl_add_manual_pages`                 |
|  0.1% |  7.1ms | 1,383 |  5.2µs |  0.1ms | `unset`                                 |
|  0.1% |  6.8ms |   139 | 48.8µs |  0.2ms | `add_executable`                        |
|  0.1% |  6.8ms |     1 |  6.8ms |  6.8ms | `cmake_parse_implicit_link_info2`       |
|  0.1% |  6.5ms |   332 | 19.7µs |  0.1ms | `message`                               |
|  0.1% |  5.4ms |    34 |  0.2ms |  0.4ms | `__check_symbol_exists_impl`            |
| <0.1% |  4.1ms |    60 |  0.1ms |  0.5ms | `check_include_file`                    |
| <0.1% |  4.0ms |    98 | 41.2µs |  0.5ms | `cmake_check_common_cleanup`            |
| <0.1% |  3.8ms |    17 |  0.2ms |  0.4ms | `find_package_handle_standard_args`     |
| <0.1% |  3.4ms |   118 | 28.7µs |  0.2ms | `cmake_check_common_init_compile_flags` |
| <0.1% |  3.3ms |    12 |  0.3ms |  1.2ms | `__check_type_size_impl`                |
| <0.1% |  3.1ms |   102 | 30.1µs |  0.2ms | `_pkgconfig_add_extra_path`             |
| <0.1% |  3.0ms |   552 |  5.5µs | 29.0µs | `math`                                  |

##### Other

|    % |    Time | Count |  Mean |    Max | Span              |
| ---: | ------: | ----: | ----: | -----: | ----------------- |
| 1.0% | 100.4ms |    49 | 2.0ms | 34.9ms | `execute_process` |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `try_compile`

|     % |    Time | Count |   Mean |     Max | Parent                       |
| ----: | ------: | ----: | -----: | ------: | ---------------------------- |
| 26.6% |   2.31s |    34 | 67.9ms | 131.3ms | `__check_symbol_exists_impl` |
| 19.7% |   1.71s |    25 | 68.5ms |  94.9ms | `check_function_exists`      |
| 16.5% |   1.43s |    26 | 55.1ms |  93.9ms | `check_include_file`         |
| 13.2% |   1.15s |    23 | 50.0ms |  84.5ms | `curl_internal_test`         |
|  9.4% | 812.7ms |    12 | 67.7ms |  93.0ms | `__check_type_size_impl`     |

##### `execute_process`

|     % |   Time | Count |   Mean |    Max | Parent                              |
| ----: | -----: | ----: | -----: | -----: | ----------------------------------- |
| 34.7% | 34.9ms |     1 | 34.9ms | 34.9ms | `cmake_determine_compiler_id_build` |
| 15.9% | 16.0ms |    12 |  1.3ms |  4.0ms | `_pkgconfig_get_combined_flags`     |
| 15.6% | 15.7ms |     9 |  1.7ms |  5.6ms | `find_package`                      |
| 12.9% | 13.0ms |     9 |  1.4ms |  4.1ms | `_pkgconfig_invoke`                 |
|  9.5% |  9.5ms |    10 |  1.0ms |  1.3ms | `_pkg_check_modules_internal`       |

##### `include`

|     % |   Time | Count |  Mean |   Max | Parent             |
| ----: | -----: | ----: | ----: | ----: | ------------------ |
| 34.6% | 17.8ms |    23 | 0.8ms | 1.3ms | `find_package`     |
| 28.2% | 14.5ms |    21 | 0.7ms | 4.6ms | `configure`        |
| 20.3% | 10.5ms |    67 | 0.2ms | 1.1ms | `include`          |
|  8.8% |  4.6ms |    24 | 0.2ms | 1.3ms | `project`          |
|  4.2% |  2.2ms |    13 | 0.2ms | 1.0ms | `add_subdirectory` |

##### `if`

|     % |  Time | Count |   Mean |    Max | Parent                              |
| ----: | ----: | ----: | -----: | -----: | ----------------------------------- |
| 10.7% | 5.3ms | 1,058 |  5.0µs |  0.1ms | `curl_add_manual_pages`             |
| 10.0% | 5.0ms |   610 |  8.2µs |  0.1ms | `cmake_parse_implicit_link_info2`   |
|  5.7% | 2.8ms |   338 |  8.3µs |  0.7ms | `find_package_handle_standard_args` |
|  5.6% | 2.8ms |   623 |  4.5µs | 19.0µs | `add_subdirectory`                  |
|  4.0% | 2.0ms |   189 | 10.4µs |  0.1ms | `cmake_parse_implicit_include_line` |

##### `try_run`

|      % |   Time | Count |   Mean |    Max | Parent                    |
| -----: | -----: | ----: | -----: | -----: | ------------------------- |
| 100.0% | 47.9ms |     1 | 47.9ms | 47.9ms | `cmake_check_source_runs` |

##### `set`

|    % |  Time | Count |  Mean |    Max | Parent                                  |
| ---: | ----: | ----: | ----: | -----: | --------------------------------------- |
| 8.4% | 2.6ms |   569 | 4.5µs | 44.0µs | `add_subdirectory`                      |
| 7.3% | 2.2ms |   377 | 6.0µs |  0.1ms | `include`                               |
| 5.4% | 1.7ms |   297 | 5.6µs |  0.1ms | `find_package_handle_standard_args`     |
| 4.6% | 1.4ms |   236 | 6.0µs | 25.0µs | `cmake_check_common_init_compile_flags` |
| 4.3% | 1.3ms |   306 | 4.3µs | 22.0µs | `_pkgconfig_add_extra_path`             |

##### `file`

|     % |   Time | Count |   Mean |    Max | Parent                        |
| ----: | -----: | ----: | -----: | -----: | ----------------------------- |
| 49.3% | 12.7ms |   133 |  0.1ms |  2.5ms | `add_subdirectory`            |
| 30.1% |  7.7ms |    35 |  0.2ms |  2.6ms | `__check_type_size_impl`      |
|  4.9% |  1.3ms |     3 |  0.4ms |  1.1ms | `find_package`                |
|  3.8% |  1.0ms |    26 | 37.3µs |  0.1ms | `curl_transform_makefile_inc` |
|  3.1% |  0.8ms |    26 | 30.6µs | 43.0µs | `check_include_file`          |

##### `string`

|     % |  Time | Count |   Mean |    Max | Parent                            |
| ----: | ----: | ----: | -----: | -----: | --------------------------------- |
| 21.2% | 5.4ms |   140 | 38.4µs |  4.4ms | `add_subdirectory`                |
| 16.5% | 4.2ms |    91 | 45.9µs |  0.3ms | `curl_transform_makefile_inc`     |
|  8.9% | 2.3ms |   528 |  4.3µs | 17.0µs | `curl_add_manual_pages`           |
|  6.9% | 1.7ms |   203 |  8.6µs |  0.3ms | `cmake_parse_implicit_link_info2` |
|  6.6% | 1.7ms |   300 |  5.6µs |  0.1ms | `__check_symbol_exists_impl`      |

##### `find_package`

|     % |   Time | Count |  Mean |   Max | Parent                   |
| ----: | -----: | ----: | ----: | ----: | ------------------------ |
| 81.8% | 20.1ms |     8 | 2.5ms | 3.5ms | `find_package`           |
| 13.1% |  3.2ms |     8 | 0.4ms | 1.1ms | `configure`              |
|  5.0% |  1.2ms |     3 | 0.4ms | 0.5ms | `curl_dependency_option` |

##### `list`

|     % |   Time | Count |   Mean |    Max | Parent                                  |
| ----: | -----: | ----: | -----: | -----: | --------------------------------------- |
| 43.6% | 10.6ms | 1,056 | 10.0µs |  0.6ms | `curl_add_manual_pages`                 |
| 32.7% |  7.9ms |   664 | 12.0µs |  1.5ms | `add_subdirectory`                      |
|  5.9% |  1.4ms |   113 | 12.8µs |  0.8ms | `include`                               |
|  3.9% |  0.9ms |   118 |  8.0µs | 33.0µs | `cmake_check_common_init_compile_flags` |
|  1.9% |  0.5ms |    80 |  5.8µs | 29.0µs | `configure`                             |

##### `add_subdirectory`

|     % |   Time | Count |  Mean |   Max | Parent             |
| ----: | -----: | ----: | ----: | ----: | ------------------ |
| 61.5% | 11.4ms |     6 | 1.9ms | 8.2ms | `configure`        |
| 38.5% |  7.1ms |    10 | 0.7ms | 2.6ms | `add_subdirectory` |

##### `curl_add_manual_pages`

|      % |  Time | Count |  Mean |   Max | Parent             |
| -----: | ----: | ----: | ----: | ----: | ------------------ |
| 100.0% | 9.8ms |     2 | 4.9ms | 7.8ms | `add_subdirectory` |

##### `find_library`

|     % |  Time | Count |  Mean |   Max | Parent           |
| ----: | ----: | ----: | ----: | ----: | ---------------- |
| 87.9% | 7.0ms |    11 | 0.6ms | 2.2ms | `find_package`   |
| 12.1% | 1.0ms |     8 | 0.1ms | 0.6ms | `_pkg_find_libs` |

##### `unset`

|     % |  Time | Count |   Mean |    Max | Parent                       |
| ----: | ----: | ----: | -----: | -----: | ---------------------------- |
| 39.9% | 2.8ms |   490 |  5.8µs |  0.1ms | `cmake_check_common_cleanup` |
| 12.2% | 0.9ms |   208 |  4.2µs | 33.0µs | `_pkgconfig_unset`           |
|  5.2% | 0.4ms |    68 |  5.4µs | 44.0µs | `__check_symbol_exists_impl` |
|  5.2% | 0.4ms |    80 |  4.6µs | 24.0µs | `_pkgconfig_set`             |
|  4.9% | 0.3ms |    25 | 14.0µs | 24.0µs | `check_function_exists`      |

##### `add_executable`

|      % |  Time | Count |   Mean |   Max | Parent             |
| -----: | ----: | ----: | -----: | ----: | ------------------ |
| 100.0% | 6.8ms |   139 | 48.8µs | 0.2ms | `add_subdirectory` |

##### `cmake_parse_implicit_link_info2`

|      % |  Time | Count |  Mean |   Max | Parent                         |
| -----: | ----: | ----: | ----: | ----: | ------------------------------ |
| 100.0% | 6.8ms |     1 | 6.8ms | 6.8ms | `cmake_determine_compiler_abi` |

##### `message`

|     % |  Time | Count |   Mean |    Max | Parent                       |
| ----: | ----: | ----: | -----: | -----: | ---------------------------- |
| 23.9% | 1.6ms |    68 | 23.0µs |  0.1ms | `__check_symbol_exists_impl` |
| 12.4% | 0.8ms |    50 | 16.3µs |  0.1ms | `check_function_exists`      |
| 12.0% | 0.8ms |    52 | 15.1µs | 35.0µs | `check_include_file`         |
| 11.9% | 0.8ms |    46 | 17.0µs |  0.1ms | `curl_internal_test`         |
|  7.6% | 0.5ms |    24 | 20.8µs |  0.1ms | `check_include_files`        |

##### `__check_symbol_exists_impl`

|      % |  Time | Count |  Mean |   Max | Parent                |
| -----: | ----: | ----: | ----: | ----: | --------------------- |
| 100.0% | 5.4ms |    34 | 0.2ms | 0.4ms | `check_symbol_exists` |

##### `check_include_file`

|     % |  Time | Count |   Mean |   Max | Parent            |
| ----: | ----: | ----: | -----: | ----: | ----------------- |
| 71.8% | 3.0ms |    24 |  0.1ms | 0.5ms | `configure`       |
| 28.2% | 1.2ms |    36 | 32.3µs | 0.1ms | `check_type_size` |

##### `cmake_check_common_cleanup`

|     % |   Time | Count |   Mean |    Max | Parent                       |
| ----: | -----: | ----: | -----: | -----: | ---------------------------- |
| 46.4% |  1.9ms |    34 |  0.1ms |  0.5ms | `__check_symbol_exists_impl` |
| 22.7% |  0.9ms |    26 | 35.3µs |  0.1ms | `check_include_file`         |
| 19.1% |  0.8ms |    25 | 30.8µs |  0.1ms | `check_function_exists`      |
| 11.2% |  0.5ms |    12 | 37.6µs |  0.1ms | `check_include_files`        |
|  0.6% | 24.0µs |     1 | 24.0µs | 24.0µs | `check_library_exists`       |

##### `find_package_handle_standard_args`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 3.8ms |    17 | 0.2ms | 0.4ms | `find_package` |

##### `cmake_check_common_init_compile_flags`

|     % |   Time | Count |   Mean |    Max | Parent                                 |
| ----: | -----: | ----: | -----: | -----: | -------------------------------------- |
| 99.3% |  3.4ms |   117 | 28.8µs |  0.2ms | `cmake_check_common_init_compile_args` |
|  0.7% | 25.0µs |     1 | 25.0µs | 25.0µs | `check_library_exists`                 |

##### `__check_type_size_impl`

|      % |  Time | Count |  Mean |   Max | Parent            |
| -----: | ----: | ----: | ----: | ----: | ----------------- |
| 100.0% | 3.3ms |    12 | 0.3ms | 1.2ms | `check_type_size` |

##### `_pkgconfig_add_extra_path`

|      % |  Time | Count |   Mean |   Max | Parent                   |
| -----: | ----: | ----: | -----: | ----: | ------------------------ |
| 100.0% | 3.1ms |   102 | 30.1µs | 0.2ms | `_pkg_set_path_internal` |

##### `math`

|     % |   Time | Count |   Mean |    Max | Parent                         |
| ----: | -----: | ----: | -----: | -----: | ------------------------------ |
| 88.6% |  2.7ms |   528 |  5.1µs | 14.0µs | `curl_add_manual_pages`        |
|  4.8% |  0.1ms |    10 | 14.4µs | 20.0µs | `cmake_push_check_state`       |
|  4.8% |  0.1ms |    10 | 14.4µs | 22.0µs | `cmake_pop_check_state`        |
|  1.1% | 34.0µs |     2 | 17.0µs | 29.0µs | `_cmake_record_install_prefix` |
|  0.5% | 14.0µs |     1 | 14.0µs | 14.0µs | `curl_count_true`              |

##### `Threads::Threads`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 2.7ms | 1,028 | 2.6µs | 0.2ms | `generate` |

##### `libcurl_shared`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 2.5ms |   960 | 2.6µs | 0.1ms | `generate` |

##### `(unnamed)`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 2.1ms |   711 | 3.0µs | 0.2ms | `generate` |

##### `TRUE`

|      % |  Time | Count |  Mean |    Max | Parent     |
| -----: | ----: | ----: | ----: | -----: | ---------- |
| 100.0% | 1.0ms |   469 | 2.2µs | 17.0µs | `generate` |

##### `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|      % |  Time | Count |  Mean |    Max | Parent     |
| -----: | ----: | ----: | ----: | -----: | ---------- |
| 100.0% | 0.9ms |   132 | 6.6µs | 28.0µs | `generate` |

##### `$<BOOL:>`

|      % |  Time | Count |  Mean |    Max | Parent                            |
| -----: | ----: | ----: | ----: | -----: | --------------------------------- |
| 100.0% | 0.8ms |   132 | 6.4µs | 23.0µs | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>` |

##### `$<BUILD_INTERFACE:/src/curl/include>`

|      % |  Time | Count |  Mean |    Max | Parent     |
| -----: | ----: | ----: | ----: | -----: | ---------- |
| 100.0% | 0.8ms |   136 | 5.6µs | 29.0µs | `generate` |

##### `BOOL`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.7ms |   132 | 5.3µs | 0.2ms | `$<BOOL:>` |

##### `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>`

|      % |  Time | Count |  Mean |    Max | Parent     |
| -----: | ----: | ----: | ----: | -----: | ---------- |
| 100.0% | 0.7ms |   136 | 4.9µs | 35.0µs | `generate` |

##### `BUILD_INTERFACE`

|      % |  Time | Count |  Mean |    Max | Parent                                 |
| -----: | ----: | ----: | ----: | -----: | -------------------------------------- |
| 100.0% | 0.5ms |   136 | 3.8µs | 32.0µs | `$<BUILD_INTERFACE:/src/curl/include>` |

##### `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.5ms |   132 | 3.8µs | 0.1ms | `generate` |

##### `$<INSTALL_INTERFACE:include>`

|      % |  Time | Count |  Mean |    Max | Parent     |
| -----: | ----: | ----: | ----: | -----: | ---------- |
| 100.0% | 0.4ms |   136 | 3.3µs | 34.0µs | `generate` |

##### `/usr/include`

|     % |  Time | Count |   Mean |    Max | Parent        |
| ----: | ----: | ----: | -----: | -----: | ------------- |
| 59.4% | 0.2ms |    65 |  3.1µs | 43.0µs | `generate`    |
| 40.6% | 0.1ms |    12 | 11.3µs |  0.1ms | `try_compile` |

##### `ZLIB::ZLIB`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.3ms |    97 | 3.4µs | 0.1ms | `generate` |

##### `OpenSSL::Crypto`

|     % |  Time | Count |  Mean |    Max | Parent        |
| ----: | ----: | ----: | ----: | -----: | ------------- |
| 79.5% | 0.3ms |    99 | 2.6µs | 15.0µs | `generate`    |
| 20.5% | 0.1ms |    20 | 3.4µs |  9.0µs | `try_compile` |

##### `CURL::OpenSSL_Crypto`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.3ms |    95 | 3.1µs | 0.1ms | `generate` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |    Mean |     Max | Span                             |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 96.1% |   9.26s |     1 |   9.26s |   9.26s | `configure`                      |
| 90.0% |   8.68s |   141 |  61.6ms | 131.3ms | `try_compile`                    |
| 24.3% |   2.34s |    34 |  68.9ms | 132.7ms | `check_symbol_exists`            |
| 24.2% |   2.33s |    34 |  68.7ms | 132.4ms | `__check_symbol_exists_impl`     |
| 17.9% |   1.73s |    25 |  69.0ms |  95.3ms | `check_function_exists`          |
| 15.0% |   1.45s |    60 |  24.1ms |  94.3ms | `check_include_file`             |
| 12.0% |   1.15s |    23 |  50.1ms |  84.7ms | `curl_internal_test`             |
|  9.9% | 955.5ms |    12 |  79.6ms | 193.2ms | `check_type_size`                |
|  8.6% | 829.7ms |    12 |  69.1ms |  96.4ms | `__check_type_size_impl`         |
|  7.7% | 744.6ms |    12 |  62.0ms | 102.5ms | `check_include_file_concat_curl` |
|  7.7% | 744.2ms |    12 |  62.0ms | 102.5ms | `check_include_files`            |
|  4.4% | 422.1ms |     7 |  60.3ms |  81.2ms | `cmake_check_source_compiles`    |
|  3.9% | 375.7ms |     1 | 375.7ms | 375.7ms | `generate`                       |
|  3.7% | 358.2ms |   206 |   1.7ms | 278.9ms | `include`                        |
|  2.8% | 268.5ms |     4 |  67.1ms |  81.2ms | `check_c_source_compiles`        |
|  2.3% | 219.3ms |    19 |  11.5ms |  66.0ms | `find_package`                   |
|  1.7% | 162.8ms |     1 | 162.8ms | 162.8ms | `project`                        |
|  1.6% | 154.3ms |     3 |  51.4ms |  56.6ms | `check_struct_has_member`        |
|  1.6% | 154.0ms |     3 |  51.3ms |  56.5ms | `check_source_compiles`          |
|  1.6% | 149.7ms |     2 |  74.9ms |  80.0ms | `curl_openssl_check_exists`      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time | Count |    Mean |     Max | Span                                                                |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------------------------------- |
| 96.1% |   9.26s |     1 |   9.26s |   9.26s | `configure`                                                         |
| 90.0% |   8.68s |   141 |  61.6ms | 131.3ms | `try_compile`                                                       |
|  3.9% | 375.7ms |     1 | 375.7ms | 375.7ms | `generate`                                                          |
|  0.5% |  47.9ms |     1 |  47.9ms |  47.9ms | `try_run`                                                           |
| <0.1% |   2.7ms | 1,028 |   2.6µs |   0.2ms | `Threads::Threads`                                                  |
| <0.1% |   2.5ms |   960 |   2.6µs |   0.1ms | `libcurl_shared`                                                    |
| <0.1% |   2.4ms |   132 |  18.3µs |   0.2ms | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                                   |
| <0.1% |   2.1ms |   711 |   3.0µs |   0.2ms | `(unnamed)`                                                         |
| <0.1% |   1.5ms |   132 |  11.7µs |   0.2ms | `$<BOOL:>`                                                          |
| <0.1% |   1.3ms |   136 |   9.4µs |   0.1ms | `$<BUILD_INTERFACE:/src/curl/include>`                              |
| <0.1% |   1.0ms |   469 |   2.2µs |  17.0µs | `TRUE`                                                              |
| <0.1% |   0.7ms |   132 |   5.3µs |   0.2ms | `BOOL`                                                              |
| <0.1% |   0.7ms |   136 |   4.9µs |  35.0µs | `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>` |
| <0.1% |   0.5ms |   136 |   3.8µs |  32.0µs | `BUILD_INTERFACE`                                                   |
| <0.1% |   0.5ms |   132 |   3.8µs |   0.1ms | `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                    |
| <0.1% |   0.4ms |   136 |   3.3µs |  34.0µs | `$<INSTALL_INTERFACE:include>`                                      |
| <0.1% |   0.3ms |    77 |   4.4µs |   0.1ms | `/usr/include`                                                      |
| <0.1% |   0.3ms |    97 |   3.4µs |   0.1ms | `ZLIB::ZLIB`                                                        |
| <0.1% |   0.3ms |   119 |   2.7µs |  15.0µs | `OpenSSL::Crypto`                                                   |
| <0.1% |   0.3ms |    95 |   3.1µs |   0.1ms | `CURL::OpenSSL_Crypto`                                              |

##### Script

|     % |    Time | Count |    Mean |     Max | Span                             |
| ----: | ------: | ----: | ------: | ------: | -------------------------------- |
| 24.3% |   2.34s |    34 |  68.9ms | 132.7ms | `check_symbol_exists`            |
| 24.2% |   2.33s |    34 |  68.7ms | 132.4ms | `__check_symbol_exists_impl`     |
| 17.9% |   1.73s |    25 |  69.0ms |  95.3ms | `check_function_exists`          |
| 15.0% |   1.45s |    60 |  24.1ms |  94.3ms | `check_include_file`             |
| 12.0% |   1.15s |    23 |  50.1ms |  84.7ms | `curl_internal_test`             |
|  9.9% | 955.5ms |    12 |  79.6ms | 193.2ms | `check_type_size`                |
|  8.6% | 829.7ms |    12 |  69.1ms |  96.4ms | `__check_type_size_impl`         |
|  7.7% | 744.6ms |    12 |  62.0ms | 102.5ms | `check_include_file_concat_curl` |
|  7.7% | 744.2ms |    12 |  62.0ms | 102.5ms | `check_include_files`            |
|  4.4% | 422.1ms |     7 |  60.3ms |  81.2ms | `cmake_check_source_compiles`    |
|  3.7% | 358.2ms |   206 |   1.7ms | 278.9ms | `include`                        |
|  2.8% | 268.5ms |     4 |  67.1ms |  81.2ms | `check_c_source_compiles`        |
|  2.3% | 219.3ms |    19 |  11.5ms |  66.0ms | `find_package`                   |
|  1.7% | 162.8ms |     1 | 162.8ms | 162.8ms | `project`                        |
|  1.6% | 154.3ms |     3 |  51.4ms |  56.6ms | `check_struct_has_member`        |
|  1.6% | 154.0ms |     3 |  51.3ms |  56.5ms | `check_source_compiles`          |
|  1.6% | 149.7ms |     2 |  74.9ms |  80.0ms | `curl_openssl_check_exists`      |
|  1.2% | 112.8ms |    16 |   7.1ms |  49.1ms | `add_subdirectory`               |
|  0.8% |  78.4ms |     1 |  78.4ms |  78.4ms | `cmake_determine_compiler_abi`   |
|  0.7% |  71.5ms |     8 |   8.9ms |  20.4ms | `pkg_check_modules`              |

##### Other

|    % |    Time | Count |  Mean |    Max | Span              |
| ---: | ------: | ----: | ----: | -----: | ----------------- |
| 1.0% | 100.4ms |    49 | 2.0ms | 34.9ms | `execute_process` |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `try_compile`

|     % |    Time | Count |    Mean |     Max | Attribute      | Value                                                                                                                                                                                                                                                                                                                                                                     |
| ----: | ------: | ----: | ------: | ------: | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 26.6% |   2.31s |    34 |  67.9ms | 131.3ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:171`                                                                                                                                                                                                                                                                                                          |
| 19.7% |   1.71s |    25 |  68.5ms |  94.9ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckFunctionExists.cmake:144`                                                                                                                                                                                                                                                                                                        |
| 16.5% |   1.43s |    26 |  55.1ms |  93.9ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckIncludeFile.cmake:157`                                                                                                                                                                                                                                                                                                           |
| 13.2% |   1.15s |    23 |  50.0ms |  84.5ms | `location`     | `/src/curl/CMake/Macros.cmake:44`                                                                                                                                                                                                                                                                                                                                         |
|  9.4% | 812.7ms |    12 |  67.7ms |  93.0ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:344`                                                                                                                                                                                                                                                                                                              |
|  9.4% | 812.7ms |    12 |  67.7ms |  93.0ms | `functionArgs` | `${result_var} SOURCE_FROM_VAR ${src} src_content COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CTS_ADD_LINK_OPTIONS} ${_CTS_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CTS_INCLUDE_DIRECTORIES} ${_CTS_LINK_DIRECTORIES} COPY_FILE ${bin}`                                                                           |
|  4.8% | 418.7ms |     7 |  59.8ms |  80.8ms | `functionArgs` | `${_var} SOURCE_FROM_VAR ${_lang_filename}.${_SRC_EXT} _source COMPILE_DEFINITIONS -D${_var} ${CMAKE_REQUIRED_DEFINITIONS} ${_CSC_ADD_LINK_OPTIONS} ${_CSC_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSC_EXTRA_CMAKE_ARGUMENTS} ${_CSC_INCLUDE_DIRECTORIES} ${_CSC_LINK_DIRECTORIES} OUTPUT_VARIABLE OUTPUT`                |
|  1.5% | 131.3ms |     1 | 131.3ms | 131.3ms | `functionArgs` | `HAVE_FREEADDRINFO SOURCE_FROM_VAR CheckSymbolExists.c _CSE_SOURCE COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CSE_ADD_LINK_OPTIONS} ${_CSE_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSE_EXTRA_CMAKE_ARGUMENTS} -DCMAKE_SKIP_RPATH:BOOL=${CMAKE_SKIP_RPATH} ${_CSE_INCLUDE_DIRECTORIES} ${_CSE_LINK_DIRECTORIES}` |
|  1.2% | 101.9ms |     1 | 101.9ms | 101.9ms | `functionArgs` | `HAVE_SYS_SELECT_H SOURCE_FROM_VAR ${src} _src_content COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CIF_ADD_LINK_OPTIONS} ${_CIF_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CIF_INCLUDE_DIRECTORIES} ${_CIF_LINK_DIRECTORIES}`                                                                                       |
|  1.2% | 100.4ms |     1 | 100.4ms | 100.4ms | `functionArgs` | `HAVE_GETIFADDRS SOURCE_FROM_VAR CheckSymbolExists.c _CSE_SOURCE COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CSE_ADD_LINK_OPTIONS} ${_CSE_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSE_EXTRA_CMAKE_ARGUMENTS} -DCMAKE_SKIP_RPATH:BOOL=${CMAKE_SKIP_RPATH} ${_CSE_INCLUDE_DIRECTORIES} ${_CSE_LINK_DIRECTORIES}`   |

##### `check_symbol_exists`

|    % |    Time | Count |    Mean |     Max | Attribute      | Value                                                             |
| ---: | ------: | ----: | ------: | ------: | -------------- | ----------------------------------------------------------------- |
| 5.7% | 132.7ms |     1 | 132.7ms | 132.7ms | `location`     | `/src/curl/CMakeLists.txt:1657`                                   |
| 4.3% | 101.4ms |     1 | 101.4ms | 101.4ms | `location`     | `/src/curl/CMakeLists.txt:1656`                                   |
| 4.3% | 100.4ms |     1 | 100.4ms | 100.4ms | `location`     | `/src/curl/CMakeLists.txt:1655`                                   |
| 4.2% |  97.6ms |     1 |  97.6ms |  97.6ms | `location`     | `/src/curl/CMakeLists.txt:1653`                                   |
| 3.9% |  91.9ms |     1 |  91.9ms |  91.9ms | `location`     | `/src/curl/CMakeLists.txt:1649`                                   |
| 5.7% | 132.7ms |     1 | 132.7ms | 132.7ms | `functionArgs` | `freeaddrinfo ${CURL_INCLUDES} HAVE_FREEADDRINFO`                 |
| 4.3% | 101.4ms |     1 | 101.4ms | 101.4ms | `functionArgs` | `getifaddrs ${CURL_INCLUDES};stdlib.h HAVE_GETIFADDRS`            |
| 4.3% | 100.4ms |     1 | 100.4ms | 100.4ms | `functionArgs` | `getaddrinfo ${CURL_INCLUDES};stdlib.h;string.h HAVE_GETADDRINFO` |
| 4.2% |  97.6ms |     1 |  97.6ms |  97.6ms | `functionArgs` | `sigaction signal.h HAVE_SIGACTION`                               |
| 3.9% |  91.9ms |     1 |  91.9ms |  91.9ms | `functionArgs` | `gethostname ${CURL_INCLUDES} HAVE_GETHOSTNAME`                   |

##### `__check_symbol_exists_impl`

|      % |    Time | Count |    Mean |     Max | Attribute      | Value                                                                                                                                                                                                                   |
| -----: | ------: | ----: | ------: | ------: | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% |   2.33s |    34 |  68.7ms | 132.4ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:99`                                                                                                                                                         |
|   5.7% | 132.4ms |     1 | 132.4ms | 132.4ms | `functionArgs` | `CheckSymbolExists.c freeaddrinfo sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/tcp.h;netinet/udp.h;unistd.h HAVE_FREEADDRINFO`                 |
|   4.3% | 101.2ms |     1 | 101.2ms | 101.2ms | `functionArgs` | `CheckSymbolExists.c getifaddrs sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/tcp.h;netinet/udp.h;unistd.h;stdlib.h HAVE_GETIFADDRS`            |
|   4.3% | 100.2ms |     1 | 100.2ms | 100.2ms | `functionArgs` | `CheckSymbolExists.c getaddrinfo sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/tcp.h;netinet/udp.h;unistd.h;stdlib.h;string.h HAVE_GETADDRINFO` |
|   4.2% |  97.3ms |     1 |  97.3ms |  97.3ms | `functionArgs` | `CheckSymbolExists.c sigaction signal.h HAVE_SIGACTION`                                                                                                                                                                 |
|   3.9% |  91.7ms |     1 |  91.7ms |  91.7ms | `functionArgs` | `CheckSymbolExists.c gethostname sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/tcp.h;netinet/udp.h;unistd.h HAVE_GETHOSTNAME`                   |

##### `check_function_exists`

|    % |   Time | Count |   Mean |    Max | Attribute      | Value                           |
| ---: | -----: | ----: | -----: | -----: | -------------- | ------------------------------- |
| 5.5% | 95.3ms |     1 | 95.3ms | 95.3ms | `location`     | `/src/curl/CMakeLists.txt:1664` |
| 5.3% | 91.0ms |     1 | 91.0ms | 91.0ms | `location`     | `/src/curl/CMakeLists.txt:1640` |
| 5.2% | 89.9ms |     1 | 89.9ms | 89.9ms | `location`     | `/src/curl/CMakeLists.txt:1663` |
| 5.2% | 89.2ms |     1 | 89.2ms | 89.2ms | `location`     | `/src/curl/CMakeLists.txt:1642` |
| 4.8% | 82.6ms |     1 | 82.6ms | 82.6ms | `location`     | `/src/curl/CMakeLists.txt:1658` |
| 5.5% | 95.3ms |     1 | 95.3ms | 95.3ms | `functionArgs` | `setrlimit HAVE_SETRLIMIT`      |
| 5.3% | 91.0ms |     1 | 91.0ms | 91.0ms | `functionArgs` | `getpass_r HAVE_GETPASS_R`      |
| 5.2% | 89.9ms |     1 | 89.9ms | 89.9ms | `functionArgs` | `setlocale HAVE_SETLOCALE`      |
| 5.2% | 89.2ms |     1 | 89.2ms | 89.2ms | `functionArgs` | `getpwuid_r HAVE_GETPWUID_R`    |
| 4.8% | 82.6ms |     1 | 82.6ms | 82.6ms | `functionArgs` | `pipe HAVE_PIPE`                |

##### `check_include_file`

|    % |   Time | Count |   Mean |    Max | Attribute      | Value                                |
| ---: | -----: | ----: | -----: | -----: | -------------- | ------------------------------------ |
| 6.5% | 94.3ms |     1 | 94.3ms | 94.3ms | `location`     | `/src/curl/CMakeLists.txt:1540`      |
| 5.6% | 81.7ms |     1 | 81.7ms | 81.7ms | `location`     | `/src/curl/CMakeLists.txt:1534`      |
| 5.3% | 77.3ms |     1 | 77.3ms | 77.3ms | `location`     | `/src/curl/CMakeLists.txt:1536`      |
| 5.0% | 73.0ms |     1 | 73.0ms | 73.0ms | `location`     | `/src/curl/CMakeLists.txt:1566`      |
| 5.0% | 72.6ms |     1 | 72.6ms | 72.6ms | `location`     | `/src/curl/CMakeLists.txt:1548`      |
| 6.5% | 94.3ms |     1 | 94.3ms | 94.3ms | `functionArgs` | `sys/un.h HAVE_SYS_UN_H`             |
| 5.6% | 81.7ms |     1 | 81.7ms | 81.7ms | `functionArgs` | `sys/param.h HAVE_SYS_PARAM_H`       |
| 5.3% | 77.3ms |     1 | 77.3ms | 77.3ms | `functionArgs` | `sys/resource.h HAVE_SYS_RESOURCE_H` |
| 5.0% | 73.0ms |     1 | 73.0ms | 73.0ms | `functionArgs` | `utime.h HAVE_UTIME_H`               |
| 5.0% | 72.6ms |     1 | 72.6ms | 72.6ms | `functionArgs` | `linux/tcp.h HAVE_LINUX_TCP_H`       |

##### `curl_internal_test`

|     % |    Time | Count |   Mean |    Max | Attribute      | Value                           |
| ----: | ------: | ----: | -----: | -----: | -------------- | ------------------------------- |
| 61.2% | 705.6ms |    13 | 54.3ms | 84.7ms | `location`     | `/src/curl/CMakeLists.txt:1734` |
| 13.1% | 151.2ms |     3 | 50.4ms | 79.5ms | `location`     | `/src/curl/CMakeLists.txt:1744` |
|  5.5% |  63.3ms |     1 | 63.3ms | 63.3ms | `location`     | `/src/curl/CMakeLists.txt:1706` |
|  5.3% |  61.4ms |     1 | 61.4ms | 61.4ms | `location`     | `/src/curl/CMakeLists.txt:1765` |
|  4.3% |  49.6ms |     1 | 49.6ms | 49.6ms | `location`     | `/src/curl/CMakeLists.txt:1814` |
| 61.2% | 705.6ms |    13 | 54.3ms | 84.7ms | `functionArgs` | `${_curl_test}`                 |
| 13.1% | 151.2ms |     3 | 50.4ms | 79.5ms | `functionArgs` | `${_curl_test}_REENTRANT`       |
|  5.5% |  63.3ms |     1 | 63.3ms | 63.3ms | `functionArgs` | `HAVE_FSETXATTR_5`              |
|  5.3% |  61.4ms |     1 | 61.4ms | 61.4ms | `functionArgs` | `HAVE_FILE_OFFSET_BITS`         |
|  4.3% |  49.6ms |     1 | 49.6ms | 49.6ms | `functionArgs` | `HAVE_CLOCK_GETTIME_MONOTONIC`  |

##### `check_type_size`

|     % |    Time | Count |    Mean |     Max | Attribute      | Value                            |
| ----: | ------: | ----: | ------: | ------: | -------------- | -------------------------------- |
| 20.2% | 193.2ms |     1 | 193.2ms | 193.2ms | `location`     | `/src/curl/CMakeLists.txt:1587`  |
| 10.1% |  96.7ms |     1 |  96.7ms |  96.7ms | `location`     | `/src/curl/CMakeLists.txt:1713`  |
|  9.2% |  88.2ms |     1 |  88.2ms |  88.2ms | `location`     | `/src/curl/CMakeLists.txt:1588`  |
|  8.7% |  83.0ms |     1 |  83.0ms |  83.0ms | `location`     | `/src/curl/CMakeLists.txt:1773`  |
|  7.6% |  72.8ms |     1 |  72.8ms |  72.8ms | `location`     | `/src/curl/CMakeLists.txt:1592`  |
| 20.2% | 193.2ms |     1 | 193.2ms | 193.2ms | `functionArgs` | `size_t SIZEOF_SIZE_T`           |
| 10.1% |  96.7ms |     1 |  96.7ms |  96.7ms | `functionArgs` | `sa_family_t SIZEOF_SA_FAMILY_T` |
|  9.2% |  88.2ms |     1 |  88.2ms |  88.2ms | `functionArgs` | `ssize_t SIZEOF_SSIZE_T`         |
|  8.7% |  83.0ms |     1 |  83.0ms |  83.0ms | `functionArgs` | `off_t SIZEOF_OFF_T`             |
|  7.6% |  72.8ms |     1 |  72.8ms |  72.8ms | `functionArgs` | `time_t SIZEOF_TIME_T`           |

##### `__check_type_size_impl`

|      % |    Time | Count |   Mean |    Max | Attribute      | Value                                                                                                                                      |
| -----: | ------: | ----: | -----: | -----: | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 829.7ms |    12 | 69.1ms | 96.4ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:476`                                                                               |
| 100.0% | 829.7ms |    12 | 69.1ms | 96.4ms | `functionArgs` | `${TYPE} ${VARIABLE} ${_CHECK_TYPE_SIZE_RESULT_VARIABLE} ${_map_file} ${_CHECK_TYPE_SIZE_BUILTIN_TYPES_ONLY} ${_CHECK_TYPE_SIZE_LANGUAGE}` |

##### `check_include_file_concat_curl`

|     % |    Time | Count |    Mean |     Max | Attribute      | Value                            |
| ----: | ------: | ----: | ------: | ------: | -------------- | -------------------------------- |
| 13.8% | 102.5ms |     1 | 102.5ms | 102.5ms | `location`     | `/src/curl/CMakeLists.txt:1537`  |
| 11.2% |  83.1ms |     1 |  83.1ms |  83.1ms | `location`     | `/src/curl/CMakeLists.txt:1547`  |
| 10.6% |  78.6ms |     1 |  78.6ms |  78.6ms | `location`     | `/src/curl/CMakeLists.txt:1539`  |
|  8.8% |  65.7ms |     1 |  65.7ms |  65.7ms | `location`     | `/src/curl/CMakeLists.txt:1552`  |
|  8.0% |  59.5ms |     1 |  59.5ms |  59.5ms | `location`     | `/src/curl/CMakeLists.txt:1543`  |
| 13.8% | 102.5ms |     1 | 102.5ms | 102.5ms | `functionArgs` | `sys/select.h HAVE_SYS_SELECT_H` |
| 11.2% |  83.1ms |     1 |  83.1ms |  83.1ms | `functionArgs` | `libgen.h HAVE_LIBGEN_H`         |
| 10.6% |  78.6ms |     1 |  78.6ms |  78.6ms | `functionArgs` | `sys/types.h HAVE_SYS_TYPES_H`   |
|  8.8% |  65.7ms |     1 |  65.7ms |  65.7ms | `functionArgs` | `netinet/in.h HAVE_NETINET_IN_H` |
|  8.0% |  59.5ms |     1 |  59.5ms |  59.5ms | `functionArgs` | `arpa/inet.h HAVE_ARPA_INET_H`   |

##### `check_include_files`

|      % |    Time | Count |    Mean |     Max | Attribute      | Value                                             |
| -----: | ------: | ----: | ------: | ------: | -------------- | ------------------------------------------------- |
| 100.0% | 744.2ms |    12 |  62.0ms | 102.5ms | `location`     | `/src/curl/CMake/Macros.cmake:31`                 |
|  13.8% | 102.5ms |     1 | 102.5ms | 102.5ms | `functionArgs` | `${CURL_INCLUDES};sys/select.h HAVE_SYS_SELECT_H` |
|  11.2% |  83.1ms |     1 |  83.1ms |  83.1ms | `functionArgs` | `${CURL_INCLUDES};libgen.h HAVE_LIBGEN_H`         |
|  10.6% |  78.6ms |     1 |  78.6ms |  78.6ms | `functionArgs` | `${CURL_INCLUDES};sys/types.h HAVE_SYS_TYPES_H`   |
|   8.8% |  65.7ms |     1 |  65.7ms |  65.7ms | `functionArgs` | `${CURL_INCLUDES};netinet/in.h HAVE_NETINET_IN_H` |
|   8.0% |  59.4ms |     1 |  59.4ms |  59.4ms | `functionArgs` | `${CURL_INCLUDES};arpa/inet.h HAVE_ARPA_INET_H`   |

##### `cmake_check_source_compiles`

|     % |    Time | Count |   Mean |    Max | Attribute      | Value                                                                                                                                                                                                                                                                                                                                                        |
| ----: | ------: | ----: | -----: | -----: | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 63.6% | 268.4ms |     4 | 67.1ms | 81.2ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckCSourceCompiles.cmake:103`                                                                                                                                                                                                                                                                                          |
| 36.4% | 153.7ms |     3 | 51.2ms | 56.2ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckSourceCompiles.cmake:212`                                                                                                                                                                                                                                                                                           |
| 36.4% | 153.7ms |     3 | 51.2ms | 56.2ms | `functionArgs` | `${_lang} ${_source} ${_var} ${ARGN}`                                                                                                                                                                                                                                                                                                                        |
| 19.2% |  81.2ms |     1 | 81.2ms | 81.2ms | `functionArgs` | `C #undef inline     #ifndef _WIN32     #include <sys/socket.h>     #include <sys/time.h>     #endif       #include <netdb.h>     int main(void)     {     #ifndef h_errno       #error force compilation error     #endif       return 0;     } HAVE_H_ERRNO `                                                                                              |
| 15.4% |  65.0ms |     1 | 65.0ms | 65.0ms | `functionArgs` | `C #undef inline       #include <sys/types.h>     #include <sys/time.h>     #include <time.h>     int main(void)     {       struct timespec ts;       (void)clock_gettime(CLOCK_MONOTONIC_RAW, &ts);       return 0;     } HAVE_CLOCK_GETTIME_MONOTONIC_RAW `                                                                                               |
| 14.8% |  62.5ms |     1 | 62.5ms | 62.5ms | `functionArgs` | `C #include <pthread.h>  static void* test_func(void* data) {   return data; }  int main(void) {   pthread_t thread;   pthread_create(&thread, NULL, test_func, NULL);   pthread_detach(thread);   pthread_cancel(thread);   pthread_join(thread, NULL);   pthread_atfork(NULL, NULL, NULL);   pthread_exit(NULL);    return 0; }  CMAKE_HAVE_LIBC_PTHREAD ` |
| 14.2% |  59.8ms |     1 | 59.8ms | 59.8ms | `functionArgs` | `C #undef inline   #ifdef _MSC_VER   #include <winsock2.h>   #endif   #ifndef _WIN32   #include <sys/time.h>   #endif   #include <time.h>   int main(void)   {     struct timeval ts;     ts.tv_sec  = 0;     ts.tv_usec = 0;     (void)ts;     return 0;   } HAVE_STRUCT_TIMEVAL `                                                                          |

##### `include`

|     % |    Time | Count |    Mean |     Max | Attribute      | Value                                                        |
| ----: | ------: | ----: | ------: | ------: | -------------- | ------------------------------------------------------------ |
| 77.9% | 278.9ms |     1 | 278.9ms | 278.9ms | `location`     | `/src/curl/CMakeLists.txt:1828`                              |
|  3.3% |  11.8ms |     1 |  11.8ms |  11.8ms | `location`     | `/src/curl/CMakeLists.txt:2473`                              |
|  2.6% |   9.2ms |     8 |   1.1ms |   1.5ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:561` |
|  1.7% |   6.0ms |     1 |   6.0ms |   6.0ms | `location`     | `/src/curl/CMakeLists.txt:1924`                              |
|  1.1% |   4.0ms |     1 |   4.0ms |   4.0ms | `location`     | `/src/curl/CMakeLists.txt:324`                               |
| 77.9% | 278.9ms |     1 | 278.9ms | 278.9ms | `functionArgs` | `CMake/OtherTests.cmake`                                     |
|  5.4% |  19.5ms |    17 |   1.1ms |   1.5ms | `functionArgs` | `FindPackageHandleStandardArgs`                              |
|  3.3% |  11.8ms |     1 |  11.8ms |  11.8ms | `functionArgs` | `CPack`                                                      |
|  1.7% |   6.0ms |     1 |   6.0ms |   6.0ms | `functionArgs` | `GNUInstallDirs`                                             |
|  1.1% |   4.0ms |     1 |   4.0ms |   4.0ms | `functionArgs` | `PickyWarnings`                                              |

##### `check_c_source_compiles`

|     % |   Time | Count |   Mean |    Max | Attribute      | Value                                                                                                                                                                                                                                                                                  |
| ----: | -----: | ----: | -----: | -----: | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 30.3% | 81.2ms |     1 | 81.2ms | 81.2ms | `location`     | `/src/curl/CMake/OtherTests.cmake:101`                                                                                                                                                                                                                                                 |
| 24.2% | 65.0ms |     1 | 65.0ms | 65.0ms | `location`     | `/src/curl/CMake/OtherTests.cmake:140`                                                                                                                                                                                                                                                 |
| 23.3% | 62.5ms |     1 | 62.5ms | 62.5ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindThreads.cmake:160`                                                                                                                                                                                                                             |
| 22.3% | 59.8ms |     1 | 59.8ms | 59.8ms | `location`     | `/src/curl/CMake/OtherTests.cmake:54`                                                                                                                                                                                                                                                  |
| 30.3% | 81.2ms |     1 | 81.2ms | 81.2ms | `functionArgs` | `${_source_epilogue}     int main(void)     {     #ifndef h_errno       #error force compilation error     #endif       return 0;     } HAVE_H_ERRNO`                                                                                                                                  |
| 24.2% | 65.0ms |     1 | 65.0ms | 65.0ms | `functionArgs` | `${_source_epilogue}     #include <sys/time.h>     #include <time.h>     int main(void)     {       struct timespec ts;       (void)clock_gettime(CLOCK_MONOTONIC_RAW, &ts);       return 0;     } HAVE_CLOCK_GETTIME_MONOTONIC_RAW`                                                   |
| 23.3% | 62.5ms |     1 | 62.5ms | 62.5ms | `functionArgs` | `${PTHREAD_C_CXX_TEST_SOURCE} CMAKE_HAVE_LIBC_PTHREAD`                                                                                                                                                                                                                                 |
| 22.3% | 59.8ms |     1 | 59.8ms | 59.8ms | `functionArgs` | `${_source_epilogue}   #ifdef _MSC_VER   #include <winsock2.h>   #endif   #ifndef _WIN32   #include <sys/time.h>   #endif   #include <time.h>   int main(void)   {     struct timeval ts;     ts.tv_sec  = 0;     ts.tv_usec = 0;     (void)ts;     return 0;   } HAVE_STRUCT_TIMEVAL` |

##### `find_package`

|     % |   Time | Count |   Mean |    Max | Attribute      | Value                             |
| ----: | -----: | ----: | -----: | -----: | -------------- | --------------------------------- |
| 30.1% | 66.0ms |     1 | 66.0ms | 66.0ms | `location`     | `/src/curl/CMakeLists.txt:627`    |
| 14.1% | 30.9ms |     3 | 10.3ms | 12.4ms | `location`     | `/src/curl/CMake/Macros.cmake:69` |
| 11.7% | 25.6ms |     1 | 25.6ms | 25.6ms | `location`     | `/src/curl/CMakeLists.txt:1293`   |
| 11.4% | 25.0ms |     1 | 25.0ms | 25.0ms | `location`     | `/src/curl/CMakeLists.txt:816`    |
| 10.6% | 23.3ms |     1 | 23.3ms | 23.3ms | `location`     | `/src/curl/CMakeLists.txt:1114`   |
| 30.1% | 66.0ms |     1 | 66.0ms | 66.0ms | `functionArgs` | `Threads`                         |
| 21.5% | 47.2ms |     8 |  5.9ms | 10.9ms | `functionArgs` | `PkgConfig QUIET`                 |
| 11.7% | 25.6ms |     1 | 25.6ms | 25.6ms | `functionArgs` | `Libpsl MODULE REQUIRED`          |
| 11.4% | 25.0ms |     1 | 25.0ms | 25.0ms | `functionArgs` | `OpenSSL REQUIRED`                |
| 10.6% | 23.3ms |     1 | 23.3ms | 23.3ms | `functionArgs` | `NGHTTP2 MODULE`                  |

##### `project`

|      % |    Time | Count |    Mean |     Max | Attribute      | Value                                           |
| -----: | ------: | ----: | ------: | ------: | -------------- | ----------------------------------------------- |
| 100.0% | 162.8ms |     1 | 162.8ms | 162.8ms | `location`     | `/src/curl/CMakeLists.txt:65`                   |
| 100.0% | 162.8ms |     1 | 162.8ms | 162.8ms | `functionArgs` | `CURL VERSION ${_curl_version_sem} LANGUAGES C` |

##### `check_struct_has_member`

|     % |   Time | Count |   Mean |    Max | Attribute      | Value                                                                            |
| ----: | -----: | ----: | -----: | -----: | -------------- | -------------------------------------------------------------------------------- |
| 36.7% | 56.6ms |     1 | 56.6ms | 56.6ms | `location`     | `/src/curl/CMakeLists.txt:1392`                                                  |
| 32.1% | 49.5ms |     1 | 49.5ms | 49.5ms | `location`     | `/src/curl/CMakeLists.txt:680`                                                   |
| 31.2% | 48.2ms |     1 | 48.2ms | 48.2ms | `location`     | `/src/curl/CMakeLists.txt:681`                                                   |
| 36.7% | 56.6ms |     1 | 56.6ms | 56.6ms | `functionArgs` | `struct sockaddr_un sun_path sys/un.h USE_UNIX_SOCKETS`                          |
| 32.1% | 49.5ms |     1 | 49.5ms | 49.5ms | `functionArgs` | `struct sockaddr_in6 sin6_scope_id netinet/in.h HAVE_SOCKADDR_IN6_SIN6_SCOPE_ID` |
| 31.2% | 48.2ms |     1 | 48.2ms | 48.2ms | `functionArgs` | `struct sockaddr_in6 sin6_addr netinet/in.h HAVE_SOCKADDR_IN6_SIN6_ADDR`         |

##### `check_source_compiles`

|      % |    Time | Count |   Mean |    Max | Attribute      | Value                                                                   |
| -----: | ------: | ----: | -----: | -----: | -------------- | ----------------------------------------------------------------------- |
| 100.0% | 154.0ms |     3 | 51.3ms | 56.5ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckStructHasMember.cmake:161`     |
|  36.7% |  56.5ms |     1 | 56.5ms | 56.5ms | `functionArgs` | `C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} USE_UNIX_SOCKETS`                |
|  32.1% |  49.4ms |     1 | 49.4ms | 49.4ms | `functionArgs` | `C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} HAVE_SOCKADDR_IN6_SIN6_SCOPE_ID` |
|  31.2% |  48.1ms |     1 | 48.1ms | 48.1ms | `functionArgs` | `C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} HAVE_SOCKADDR_IN6_SIN6_ADDR`     |

##### `curl_openssl_check_exists`

|     % |   Time | Count |   Mean |    Max | Attribute      | Value                                                |
| ----: | -----: | ----: | -----: | -----: | -------------- | ---------------------------------------------------- |
| 53.4% | 80.0ms |     1 | 80.0ms | 80.0ms | `location`     | `/src/curl/CMakeLists.txt:1060`                      |
| 46.6% | 69.8ms |     1 | 69.8ms | 69.8ms | `location`     | `/src/curl/CMakeLists.txt:1063`                      |
| 53.4% | 80.0ms |     1 | 80.0ms | 80.0ms | `functionArgs` | `DES_ecb_encrypt openssl/des.h HAVE_DES_ECB_ENCRYPT` |
| 46.6% | 69.8ms |     1 | 69.8ms | 69.8ms | `functionArgs` | `SSL_set0_wbio HAVE_SSL_SET0_WBIO`                   |

##### `add_subdirectory`

|     % |   Time | Count |   Mean |    Max | Attribute      | Value                                      |
| ----: | -----: | ----: | -----: | -----: | -------------- | ------------------------------------------ |
| 43.5% | 49.1ms |     1 | 49.1ms | 49.1ms | `location`     | `/src/curl/CMakeLists.txt:1941`            |
| 41.4% | 46.7ms |     1 | 46.7ms | 46.7ms | `location`     | `/src/curl/docs/CMakeLists.txt:26`         |
| 37.7% | 42.6ms |     1 | 42.6ms | 42.6ms | `location`     | `/src/curl/CMakeLists.txt:1954`            |
| 33.9% | 38.2ms |     1 | 38.2ms | 38.2ms | `location`     | `/src/curl/docs/libcurl/CMakeLists.txt:87` |
| 11.9% | 13.4ms |     1 | 13.4ms | 13.4ms | `location`     | `/src/curl/CMakeLists.txt:1958`            |
| 43.5% | 49.1ms |     1 | 49.1ms | 49.1ms | `functionArgs` | `docs`                                     |
| 41.4% | 46.7ms |     1 | 46.7ms | 46.7ms | `functionArgs` | `libcurl`                                  |
| 37.7% | 42.6ms |     1 | 42.6ms | 42.6ms | `functionArgs` | `docs/examples`                            |
| 33.9% | 38.2ms |     1 | 38.2ms | 38.2ms | `functionArgs` | `opts`                                     |
| 11.9% | 13.4ms |     1 | 13.4ms | 13.4ms | `functionArgs` | `tests`                                    |

##### `execute_process`

|     % |   Time | Count |   Mean |    Max | Attribute      | Value                                                                                                                                                                                                                                                                                                                                                 |
| ----: | -----: | ----: | -----: | -----: | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 34.7% | 34.9ms |     1 | 34.9ms | 34.9ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeDetermineCompilerId.cmake:983`                                                                                                                                                                                                                                                                               |
| 12.9% | 13.0ms |     9 |  1.4ms |  4.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:593`                                                                                                                                                                                                                                                                                          |
| 11.7% | 11.7ms |     8 |  1.5ms |  5.6ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:530`                                                                                                                                                                                                                                                                                          |
|  9.5% |  9.5ms |    10 |  1.0ms |  1.3ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:1226`                                                                                                                                                                                                                                                                                         |
|  5.6% |  5.7ms |     3 |  1.9ms |  4.0ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:1108`                                                                                                                                                                                                                                                                                         |
| 34.7% | 34.9ms |     1 | 34.9ms | 34.9ms | `functionArgs` | `COMMAND ${CMAKE_${lang}_COMPILER} ${CMAKE_${lang}_COMPILER_ID_ARG1} ${userflags} ${testflags} ${CMAKE_${lang}_COMPILER_ID_FLAGS_ALWAYS} ${src} WORKING_DIRECTORY ${CMAKE_${lang}_COMPILER_ID_DIR} OUTPUT_VARIABLE CMAKE_${lang}_COMPILER_ID_OUTPUT ERROR_VARIABLE CMAKE_${lang}_COMPILER_ID_OUTPUT RESULT_VARIABLE CMAKE_${lang}_COMPILER_ID_RESULT` |
| 11.7% | 11.7ms |     8 |  1.5ms |  5.6ms | `functionArgs` | `COMMAND ${PKG_CONFIG_EXECUTABLE} ${PKG_CONFIG_ARGN} --version OUTPUT_VARIABLE PkgConfig_VERSION OUTPUT_STRIP_TRAILING_WHITESPACE ERROR_VARIABLE _PKG_CONFIG_VERSION_ERROR ERROR_STRIP_TRAILING_WHITESPACE RESULT_VARIABLE _PKG_CONFIG_VERSION_RESULT`                                                                                                |
|  9.5% |  9.5ms |    10 |  1.0ms |  1.3ms | `functionArgs` | `COMMAND ${PKG_CONFIG_EXECUTABLE} ${PKG_CONFIG_ARGN} ${_pkg_check_modules_exist_query} OUTPUT_VARIABLE _pkgconfig_module_version RESULT_VARIABLE _pkgconfig_retval ERROR_VARIABLE _pkgconfig_error OUTPUT_STRIP_TRAILING_WHITESPACE ERROR_STRIP_TRAILING_WHITESPACE`                                                                                  |
|  4.0% |  4.1ms |     1 |  4.1ms |  4.1ms | `functionArgs` | `COMMAND ${PKG_CONFIG_EXECUTABLE} ${PKG_CONFIG_ARGN} --variable=prefix openssl OUTPUT_VARIABLE _pkgconfig_invoke_result RESULT_VARIABLE _pkgconfig_failed OUTPUT_STRIP_TRAILING_WHITESPACE`                                                                                                                                                           |
|  4.0% |  4.0ms |     1 |  4.0ms |  4.0ms | `functionArgs` | `COMMAND ${PERL_EXECUTABLE} -V:version OUTPUT_VARIABLE PERL_VERSION_OUTPUT_VARIABLE RESULT_VARIABLE PERL_VERSION_RESULT_VARIABLE ERROR_QUIET OUTPUT_STRIP_TRAILING_WHITESPACE`                                                                                                                                                                        |

##### `cmake_determine_compiler_abi`

|      % |   Time | Count |   Mean |    Max | Attribute      | Value                                                            |
| -----: | -----: | ----: | -----: | -----: | -------------- | ---------------------------------------------------------------- |
| 100.0% | 78.4ms |     1 | 78.4ms | 78.4ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeTestCCompiler.cmake:26` |
| 100.0% | 78.4ms |     1 | 78.4ms | 78.4ms | `functionArgs` | `C ${CMAKE_ROOT}/Modules/CMakeCCompilerABI.c`                    |

##### `pkg_check_modules`

|     % |   Time | Count |   Mean |    Max | Attribute      | Value                                                      |
| ----: | -----: | ----: | -----: | -----: | -------------- | ---------------------------------------------------------- |
| 28.5% | 20.4ms |     1 | 20.4ms | 20.4ms | `location`     | `/src/curl/CMake/FindLibpsl.cmake:43`                      |
| 24.5% | 17.5ms |     1 | 17.5ms | 17.5ms | `location`     | `/src/curl/CMake/FindNGHTTP2.cmake:44`                     |
| 22.9% | 16.4ms |     1 | 16.4ms | 16.4ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindOpenSSL.cmake:297` |
|  5.5% |  3.9ms |     1 |  3.9ms |  3.9ms | `location`     | `/src/curl/CMake/FindBrotli.cmake:46`                      |
|  5.2% |  3.7ms |     1 |  3.7ms |  3.7ms | `location`     | `/src/curl/CMake/FindLDAP.cmake:45`                        |
| 28.5% | 20.4ms |     1 | 20.4ms | 20.4ms | `functionArgs` | `_libpsl ${_libpsl_pc_requires}`                           |
| 24.5% | 17.5ms |     1 | 17.5ms | 17.5ms | `functionArgs` | `_nghttp2 ${_nghttp2_pc_requires}`                         |
| 22.9% | 16.4ms |     1 | 16.4ms | 16.4ms | `functionArgs` | `_OPENSSL QUIET openssl`                                   |
|  5.5% |  3.9ms |     1 |  3.9ms |  3.9ms | `functionArgs` | `_brotli ${_brotli_pc_requires}`                           |
|  5.2% |  3.7ms |     1 |  3.7ms |  3.7ms | `functionArgs` | `_ldap ${_ldap_pc_requires}`                               |

##### `try_run`

|      % |   Time | Count |   Mean |    Max | Attribute      | Value                                                                                                                                                                                                                                                                                                                                                                                       |
| -----: | -----: | ----: | -----: | -----: | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 47.9ms |     1 | 47.9ms | 47.9ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/Internal/CheckSourceRuns.cmake:76`                                                                                                                                                                                                                                                                                                                      |
| 100.0% | 47.9ms |     1 | 47.9ms | 47.9ms | `functionArgs` | `${_var}_EXITCODE ${_var}_COMPILED SOURCE_FROM_VAR src.${_SRC_EXT} _source COMPILE_DEFINITIONS -D${_var} ${CMAKE_REQUIRED_DEFINITIONS} ${_CSR_ADD_LINK_OPTIONS} ${_CSR_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSR_EXTRA_CMAKE_ARGUMENTS} -DCMAKE_SKIP_RPATH:BOOL=${CMAKE_SKIP_RPATH} ${_CSR_INCLUDE_DIRECTORIES} ${_CSR_LINK_DIRECTORIES}` |

#### Threads

Threads with the largest contribution to each span's total time.

##### `configure`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 9.26s |     1 | 9.26s | 9.26s | `(unnamed)` |

##### `try_compile`

|      % |  Time | Count |   Mean |     Max | Thread      |
| -----: | ----: | ----: | -----: | ------: | ----------- |
| 100.0% | 8.68s |   141 | 61.6ms | 131.3ms | `(unnamed)` |

##### `check_symbol_exists`

|      % |  Time | Count |   Mean |     Max | Thread      |
| -----: | ----: | ----: | -----: | ------: | ----------- |
| 100.0% | 2.34s |    34 | 68.9ms | 132.7ms | `(unnamed)` |

##### `__check_symbol_exists_impl`

|      % |  Time | Count |   Mean |     Max | Thread      |
| -----: | ----: | ----: | -----: | ------: | ----------- |
| 100.0% | 2.33s |    34 | 68.7ms | 132.4ms | `(unnamed)` |

##### `check_function_exists`

|      % |  Time | Count |   Mean |    Max | Thread      |
| -----: | ----: | ----: | -----: | -----: | ----------- |
| 100.0% | 1.73s |    25 | 69.0ms | 95.3ms | `(unnamed)` |

##### `check_include_file`

|      % |  Time | Count |   Mean |    Max | Thread      |
| -----: | ----: | ----: | -----: | -----: | ----------- |
| 100.0% | 1.45s |    60 | 24.1ms | 94.3ms | `(unnamed)` |

##### `curl_internal_test`

|      % |  Time | Count |   Mean |    Max | Thread      |
| -----: | ----: | ----: | -----: | -----: | ----------- |
| 100.0% | 1.15s |    23 | 50.1ms | 84.7ms | `(unnamed)` |

##### `check_type_size`

|      % |    Time | Count |   Mean |     Max | Thread      |
| -----: | ------: | ----: | -----: | ------: | ----------- |
| 100.0% | 955.5ms |    12 | 79.6ms | 193.2ms | `(unnamed)` |

##### `__check_type_size_impl`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 829.7ms |    12 | 69.1ms | 96.4ms | `(unnamed)` |

##### `check_include_file_concat_curl`

|      % |    Time | Count |   Mean |     Max | Thread      |
| -----: | ------: | ----: | -----: | ------: | ----------- |
| 100.0% | 744.6ms |    12 | 62.0ms | 102.5ms | `(unnamed)` |

##### `check_include_files`

|      % |    Time | Count |   Mean |     Max | Thread      |
| -----: | ------: | ----: | -----: | ------: | ----------- |
| 100.0% | 744.2ms |    12 | 62.0ms | 102.5ms | `(unnamed)` |

##### `cmake_check_source_compiles`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 422.1ms |     7 | 60.3ms | 81.2ms | `(unnamed)` |

##### `generate`

|      % |    Time | Count |    Mean |     Max | Thread      |
| -----: | ------: | ----: | ------: | ------: | ----------- |
| 100.0% | 375.7ms |     1 | 375.7ms | 375.7ms | `(unnamed)` |

##### `include`

|      % |    Time | Count |  Mean |     Max | Thread      |
| -----: | ------: | ----: | ----: | ------: | ----------- |
| 100.0% | 358.2ms |   206 | 1.7ms | 278.9ms | `(unnamed)` |

##### `check_c_source_compiles`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 268.5ms |     4 | 67.1ms | 81.2ms | `(unnamed)` |

##### `find_package`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 219.3ms |    19 | 11.5ms | 66.0ms | `(unnamed)` |

##### `project`

|      % |    Time | Count |    Mean |     Max | Thread      |
| -----: | ------: | ----: | ------: | ------: | ----------- |
| 100.0% | 162.8ms |     1 | 162.8ms | 162.8ms | `(unnamed)` |

##### `check_struct_has_member`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 154.3ms |     3 | 51.4ms | 56.6ms | `(unnamed)` |

##### `check_source_compiles`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 154.0ms |     3 | 51.3ms | 56.5ms | `(unnamed)` |

##### `curl_openssl_check_exists`

|      % |    Time | Count |   Mean |    Max | Thread      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 149.7ms |     2 | 74.9ms | 80.0ms | `(unnamed)` |

##### `add_subdirectory`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 112.8ms |    16 | 7.1ms | 49.1ms | `(unnamed)` |

##### `execute_process`

|      % |    Time | Count |  Mean |    Max | Thread      |
| -----: | ------: | ----: | ----: | -----: | ----------- |
| 100.0% | 100.4ms |    49 | 2.0ms | 34.9ms | `(unnamed)` |

##### `cmake_determine_compiler_abi`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 78.4ms |     1 | 78.4ms | 78.4ms | `(unnamed)` |

##### `pkg_check_modules`

|      % |   Time | Count |  Mean |    Max | Thread      |
| -----: | -----: | ----: | ----: | -----: | ----------- |
| 100.0% | 71.5ms |     8 | 8.9ms | 20.4ms | `(unnamed)` |

##### `try_run`

|      % |   Time | Count |   Mean |    Max | Thread      |
| -----: | -----: | ----: | -----: | -----: | ----------- |
| 100.0% | 47.9ms |     1 | 47.9ms | 47.9ms | `(unnamed)` |

##### `Threads::Threads`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.7ms | 1,028 | 2.6µs | 0.2ms | `(unnamed)` |

##### `libcurl_shared`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.5ms |   960 | 2.6µs | 0.1ms | `(unnamed)` |

##### `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 2.4ms |   132 | 18.3µs | 0.2ms | `(unnamed)` |

##### `(unnamed)`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 2.1ms |   711 | 3.0µs | 0.2ms | `(unnamed)` |

##### `$<BOOL:>`

|      % |  Time | Count |   Mean |   Max | Thread      |
| -----: | ----: | ----: | -----: | ----: | ----------- |
| 100.0% | 1.5ms |   132 | 11.7µs | 0.2ms | `(unnamed)` |

##### `$<BUILD_INTERFACE:/src/curl/include>`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 1.3ms |   136 | 9.4µs | 0.1ms | `(unnamed)` |

##### `TRUE`

|      % |  Time | Count |  Mean |    Max | Thread      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 1.0ms |   469 | 2.2µs | 17.0µs | `(unnamed)` |

##### `BOOL`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.7ms |   132 | 5.3µs | 0.2ms | `(unnamed)` |

##### `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>`

|      % |  Time | Count |  Mean |    Max | Thread      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 0.7ms |   136 | 4.9µs | 35.0µs | `(unnamed)` |

##### `BUILD_INTERFACE`

|      % |  Time | Count |  Mean |    Max | Thread      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 0.5ms |   136 | 3.8µs | 32.0µs | `(unnamed)` |

##### `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.5ms |   132 | 3.8µs | 0.1ms | `(unnamed)` |

##### `$<INSTALL_INTERFACE:include>`

|      % |  Time | Count |  Mean |    Max | Thread      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 0.4ms |   136 | 3.3µs | 34.0µs | `(unnamed)` |

##### `/usr/include`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.3ms |    77 | 4.4µs | 0.1ms | `(unnamed)` |

##### `ZLIB::ZLIB`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.3ms |    97 | 3.4µs | 0.1ms | `(unnamed)` |

##### `OpenSSL::Crypto`

|      % |  Time | Count |  Mean |    Max | Thread      |
| -----: | ----: | ----: | ----: | -----: | ----------- |
| 100.0% | 0.3ms |   119 | 2.7µs | 15.0µs | `(unnamed)` |

##### `CURL::OpenSSL_Crypto`

|      % |  Time | Count |  Mean |   Max | Thread      |
| -----: | ----: | ----: | ----: | ----: | ----------- |
| 100.0% | 0.3ms |    95 | 3.1µs | 0.1ms | `(unnamed)` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `try_compile`

|     % |    Time | Count |   Mean |     Max | Parent                       |
| ----: | ------: | ----: | -----: | ------: | ---------------------------- |
| 26.6% |   2.31s |    34 | 67.9ms | 131.3ms | `__check_symbol_exists_impl` |
| 19.7% |   1.71s |    25 | 68.5ms |  94.9ms | `check_function_exists`      |
| 16.5% |   1.43s |    26 | 55.1ms |  93.9ms | `check_include_file`         |
| 13.2% |   1.15s |    23 | 50.0ms |  84.5ms | `curl_internal_test`         |
|  9.4% | 812.7ms |    12 | 67.7ms |  93.0ms | `__check_type_size_impl`     |

##### `check_symbol_exists`

|     % |   Time | Count |   Mean |     Max | Parent                      |
| ----: | -----: | ----: | -----: | ------: | --------------------------- |
| 96.6% |  2.26s |    33 | 68.6ms | 132.7ms | `configure`                 |
|  3.4% | 79.6ms |     1 | 79.6ms |  79.6ms | `curl_openssl_check_exists` |

##### `__check_symbol_exists_impl`

|      % |  Time | Count |   Mean |     Max | Parent                |
| -----: | ----: | ----: | -----: | ------: | --------------------- |
| 100.0% | 2.33s |    34 | 68.7ms | 132.4ms | `check_symbol_exists` |

##### `check_function_exists`

|     % |   Time | Count |   Mean |    Max | Parent                      |
| ----: | -----: | ----: | -----: | -----: | --------------------------- |
| 96.0% |  1.66s |    24 | 69.0ms | 95.3ms | `configure`                 |
|  4.0% | 69.2ms |     1 | 69.2ms | 69.2ms | `curl_openssl_check_exists` |

##### `check_include_file`

|     % |    Time | Count |   Mean |    Max | Parent            |
| ----: | ------: | ----: | -----: | -----: | ----------------- |
| 91.5% |   1.32s |    24 | 55.1ms | 94.3ms | `configure`       |
|  8.5% | 123.1ms |    36 |  3.4ms | 64.4ms | `check_type_size` |

##### `curl_internal_test`

|      % |  Time | Count |   Mean |    Max | Parent      |
| -----: | ----: | ----: | -----: | -----: | ----------- |
| 100.0% | 1.15s |    23 | 50.1ms | 84.7ms | `configure` |

##### `check_type_size`

|     % |    Time | Count |   Mean |     Max | Parent      |
| ----: | ------: | ----: | -----: | ------: | ----------- |
| 92.6% | 884.5ms |    11 | 80.4ms | 193.2ms | `configure` |
|  7.4% |  71.0ms |     1 | 71.0ms |  71.0ms | `include`   |

##### `__check_type_size_impl`

|      % |    Time | Count |   Mean |    Max | Parent            |
| -----: | ------: | ----: | -----: | -----: | ----------------- |
| 100.0% | 829.7ms |    12 | 69.1ms | 96.4ms | `check_type_size` |

##### `check_include_file_concat_curl`

|      % |    Time | Count |   Mean |     Max | Parent      |
| -----: | ------: | ----: | -----: | ------: | ----------- |
| 100.0% | 744.6ms |    12 | 62.0ms | 102.5ms | `configure` |

##### `check_include_files`

|      % |    Time | Count |   Mean |     Max | Parent                           |
| -----: | ------: | ----: | -----: | ------: | -------------------------------- |
| 100.0% | 744.2ms |    12 | 62.0ms | 102.5ms | `check_include_file_concat_curl` |

##### `cmake_check_source_compiles`

|     % |    Time | Count |   Mean |    Max | Parent                    |
| ----: | ------: | ----: | -----: | -----: | ------------------------- |
| 63.6% | 268.4ms |     4 | 67.1ms | 81.2ms | `check_c_source_compiles` |
| 36.4% | 153.7ms |     3 | 51.2ms | 56.2ms | `check_source_compiles`   |

##### `include`

|     % |    Time | Count |   Mean |     Max | Parent             |
| ----: | ------: | ----: | -----: | ------: | ------------------ |
| 87.2% | 312.4ms |    21 | 14.9ms | 278.9ms | `configure`        |
|  5.7% |  20.6ms |    23 |  0.9ms |   1.5ms | `find_package`     |
|  5.5% |  19.6ms |    24 |  0.8ms |   3.9ms | `project`          |
|  3.9% |  14.0ms |    67 |  0.2ms |   2.6ms | `include`          |
|  0.8% |   2.9ms |    13 |  0.2ms |   1.1ms | `add_subdirectory` |

##### `check_c_source_compiles`

|     % |    Time | Count |   Mean |    Max | Parent                |
| ----: | ------: | ----: | -----: | -----: | --------------------- |
| 76.7% | 206.0ms |     3 | 68.7ms | 81.2ms | `include`             |
| 23.3% |  62.5ms |     1 | 62.5ms | 62.5ms | `_threads_check_libc` |

##### `find_package`

|     % |    Time | Count |   Mean |    Max | Parent                   |
| ----: | ------: | ----: | -----: | -----: | ------------------------ |
| 85.9% | 188.4ms |     8 | 23.6ms | 66.0ms | `configure`              |
| 21.5% |  47.2ms |     8 |  5.9ms | 10.9ms | `find_package`           |
| 14.1% |  30.9ms |     3 | 10.3ms | 12.4ms | `curl_dependency_option` |

##### `project`

|      % |    Time | Count |    Mean |     Max | Parent      |
| -----: | ------: | ----: | ------: | ------: | ----------- |
| 100.0% | 162.8ms |     1 | 162.8ms | 162.8ms | `configure` |

##### `check_struct_has_member`

|      % |    Time | Count |   Mean |    Max | Parent      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 154.3ms |     3 | 51.4ms | 56.6ms | `configure` |

##### `check_source_compiles`

|      % |    Time | Count |   Mean |    Max | Parent                    |
| -----: | ------: | ----: | -----: | -----: | ------------------------- |
| 100.0% | 154.0ms |     3 | 51.3ms | 56.5ms | `check_struct_has_member` |

##### `curl_openssl_check_exists`

|      % |    Time | Count |   Mean |    Max | Parent      |
| -----: | ------: | ----: | -----: | -----: | ----------- |
| 100.0% | 149.7ms |     2 | 74.9ms | 80.0ms | `configure` |

##### `add_subdirectory`

|      % |    Time | Count |   Mean |    Max | Parent             |
| -----: | ------: | ----: | -----: | -----: | ------------------ |
| 100.0% | 112.8ms |     6 | 18.8ms | 49.1ms | `configure`        |
|  52.6% |  59.3ms |    10 |  5.9ms | 46.7ms | `add_subdirectory` |

##### `execute_process`

|     % |   Time | Count |   Mean |    Max | Parent                              |
| ----: | -----: | ----: | -----: | -----: | ----------------------------------- |
| 34.7% | 34.9ms |     1 | 34.9ms | 34.9ms | `cmake_determine_compiler_id_build` |
| 15.9% | 16.0ms |    12 |  1.3ms |  4.0ms | `_pkgconfig_get_combined_flags`     |
| 15.6% | 15.7ms |     9 |  1.7ms |  5.6ms | `find_package`                      |
| 12.9% | 13.0ms |     9 |  1.4ms |  4.1ms | `_pkgconfig_invoke`                 |
|  9.5% |  9.5ms |    10 |  1.0ms |  1.3ms | `_pkg_check_modules_internal`       |

##### `cmake_determine_compiler_abi`

|      % |   Time | Count |   Mean |    Max | Parent    |
| -----: | -----: | ----: | -----: | -----: | --------- |
| 100.0% | 78.4ms |     1 | 78.4ms | 78.4ms | `project` |

##### `pkg_check_modules`

|      % |   Time | Count |  Mean |    Max | Parent         |
| -----: | -----: | ----: | ----: | -----: | -------------- |
| 100.0% | 71.5ms |     8 | 8.9ms | 20.4ms | `find_package` |

##### `try_run`

|      % |   Time | Count |   Mean |    Max | Parent                    |
| -----: | -----: | ----: | -----: | -----: | ------------------------- |
| 100.0% | 47.9ms |     1 | 47.9ms | 47.9ms | `cmake_check_source_runs` |

##### `Threads::Threads`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 2.7ms | 1,028 | 2.6µs | 0.2ms | `generate` |

##### `libcurl_shared`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 2.5ms |   960 | 2.6µs | 0.1ms | `generate` |

##### `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|      % |  Time | Count |   Mean |   Max | Parent     |
| -----: | ----: | ----: | -----: | ----: | ---------- |
| 100.0% | 2.4ms |   132 | 18.3µs | 0.2ms | `generate` |

##### `(unnamed)`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 2.1ms |   711 | 3.0µs | 0.2ms | `generate` |

##### `$<BOOL:>`

|      % |  Time | Count |   Mean |   Max | Parent                            |
| -----: | ----: | ----: | -----: | ----: | --------------------------------- |
| 100.0% | 1.5ms |   132 | 11.7µs | 0.2ms | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>` |

##### `$<BUILD_INTERFACE:/src/curl/include>`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 1.3ms |   136 | 9.4µs | 0.1ms | `generate` |

##### `TRUE`

|      % |  Time | Count |  Mean |    Max | Parent     |
| -----: | ----: | ----: | ----: | -----: | ---------- |
| 100.0% | 1.0ms |   469 | 2.2µs | 17.0µs | `generate` |

##### `BOOL`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.7ms |   132 | 5.3µs | 0.2ms | `$<BOOL:>` |

##### `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>`

|      % |  Time | Count |  Mean |    Max | Parent     |
| -----: | ----: | ----: | ----: | -----: | ---------- |
| 100.0% | 0.7ms |   136 | 4.9µs | 35.0µs | `generate` |

##### `BUILD_INTERFACE`

|      % |  Time | Count |  Mean |    Max | Parent                                 |
| -----: | ----: | ----: | ----: | -----: | -------------------------------------- |
| 100.0% | 0.5ms |   136 | 3.8µs | 32.0µs | `$<BUILD_INTERFACE:/src/curl/include>` |

##### `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.5ms |   132 | 3.8µs | 0.1ms | `generate` |

##### `$<INSTALL_INTERFACE:include>`

|      % |  Time | Count |  Mean |    Max | Parent     |
| -----: | ----: | ----: | ----: | -----: | ---------- |
| 100.0% | 0.4ms |   136 | 3.3µs | 34.0µs | `generate` |

##### `/usr/include`

|     % |  Time | Count |   Mean |    Max | Parent        |
| ----: | ----: | ----: | -----: | -----: | ------------- |
| 59.4% | 0.2ms |    65 |  3.1µs | 43.0µs | `generate`    |
| 40.6% | 0.1ms |    12 | 11.3µs |  0.1ms | `try_compile` |

##### `ZLIB::ZLIB`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.3ms |    97 | 3.4µs | 0.1ms | `generate` |

##### `OpenSSL::Crypto`

|     % |  Time | Count |  Mean |    Max | Parent        |
| ----: | ----: | ----: | ----: | -----: | ------------- |
| 79.5% | 0.3ms |    99 | 2.6µs | 15.0µs | `generate`    |
| 20.5% | 0.1ms |    20 | 3.4µs |  9.0µs | `try_compile` |

##### `CURL::OpenSSL_Crypto`

|      % |  Time | Count |  Mean |   Max | Parent     |
| -----: | ----: | ----: | ----: | ----: | ---------- |
| 100.0% | 0.3ms |    95 | 3.1µs | 0.1ms | `generate` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `configure`

|     % |    Time | Count |   Mean |     Max | Child                   |
| ----: | ------: | ----: | -----: | ------: | ----------------------- |
| 24.4% |   2.26s |    33 | 68.6ms | 132.7ms | `check_symbol_exists`   |
| 17.9% |   1.66s |    24 | 69.0ms |  95.3ms | `check_function_exists` |
| 14.3% |   1.32s |    24 | 55.1ms |  94.3ms | `check_include_file`    |
| 12.4% |   1.15s |    23 | 50.1ms |  84.7ms | `curl_internal_test`    |
|  9.5% | 884.5ms |    11 | 80.4ms | 193.2ms | `check_type_size`       |

##### `try_compile`

|     % |  Time | Count |   Mean |   Max | Child             |
| ----: | ----: | ----: | -----: | ----: | ----------------- |
| <0.1% | 0.1ms |    12 | 11.3µs | 0.1ms | `/usr/include`    |
| <0.1% | 0.1ms |    20 |  3.4µs | 9.0µs | `OpenSSL::Crypto` |

##### `check_symbol_exists`

|     % |  Time | Count |   Mean |     Max | Child                                 |
| ----: | ----: | ----: | -----: | ------: | ------------------------------------- |
| 99.6% | 2.33s |    34 | 68.7ms | 132.4ms | `__check_symbol_exists_impl`          |
|  0.2% | 5.6ms |    34 |  0.2ms |   1.6ms | `__check_symbol_exists_filter_flags`  |
|  0.1% | 2.8ms |    34 |  0.1ms |   0.2ms | `__check_symbol_exists_restore_flags` |
| <0.1% | 0.2ms |    34 |  6.5µs |  42.0µs | `if`                                  |

##### `__check_symbol_exists_impl`

|     % |  Time | Count |   Mean |     Max | Child                          |
| ----: | ----: | ----: | -----: | ------: | ------------------------------ |
| 99.0% | 2.31s |    34 | 67.9ms | 131.3ms | `try_compile`                  |
|  0.4% | 9.6ms |    34 |  0.3ms |   1.6ms | `cmake_check_common_init_args` |
|  0.1% | 3.0ms |    34 |  0.1ms |   0.6ms | `cmake_check_common_cleanup`   |
|  0.1% | 1.7ms |   300 |  5.6µs |   0.1ms | `string`                       |
|  0.1% | 1.6ms |   170 |  9.7µs |  29.0µs | `if`                           |

##### `check_function_exists`

|     % |  Time | Count |   Mean |    Max | Child                          |
| ----: | ----: | ----: | -----: | -----: | ------------------------------ |
| 99.3% | 1.71s |    25 | 68.5ms | 94.9ms | `try_compile`                  |
|  0.3% | 5.6ms |    25 |  0.2ms |  0.6ms | `cmake_check_common_init_args` |
|  0.1% | 1.5ms |    25 |  0.1ms |  0.2ms | `cmake_check_common_cleanup`   |
|  0.1% | 1.0ms |   125 |  8.1µs | 27.0µs | `if`                           |
| <0.1% | 0.8ms |    50 | 16.3µs |  0.1ms | `message`                      |

##### `check_include_file`

|     % |  Time | Count |   Mean |    Max | Child                                  |
| ----: | ----: | ----: | -----: | -----: | -------------------------------------- |
| 99.1% | 1.43s |    26 | 55.1ms | 93.9ms | `try_compile`                          |
|  0.2% | 2.6ms |    26 |  0.1ms |  0.1ms | `cmake_check_common_init_compile_args` |
|  0.1% | 1.6ms |   216 |  7.5µs |  0.1ms | `if`                                   |
|  0.1% | 1.6ms |    26 |  0.1ms |  0.1ms | `cmake_check_common_cleanup`           |
|  0.1% | 0.8ms |    26 | 30.6µs | 43.0µs | `file`                                 |

##### `curl_internal_test`

|     % |  Time | Count |   Mean |    Max | Child         |
| ----: | ----: | ----: | -----: | -----: | ------------- |
| 99.7% | 1.15s |    23 | 50.0ms | 84.5ms | `try_compile` |
|  0.1% | 0.8ms |    46 | 17.0µs |  0.1ms | `message`     |
|  0.1% | 0.6ms |    46 | 13.6µs | 41.0µs | `if`          |
| <0.1% | 0.3ms |    23 | 11.4µs | 26.0µs | `set`         |

##### `check_type_size`

|     % |    Time | Count |   Mean |    Max | Child                    |
| ----: | ------: | ----: | -----: | -----: | ------------------------ |
| 86.8% | 829.7ms |    12 | 69.1ms | 96.4ms | `__check_type_size_impl` |
| 12.9% | 123.1ms |    36 |  3.4ms | 64.4ms | `check_include_file`     |
|  0.1% |   0.7ms |    72 |  9.3µs |  0.2ms | `set`                    |
| <0.1% |   0.5ms |    84 |  5.6µs | 24.0µs | `if`                     |
| <0.1% |   0.2ms |    12 | 14.1µs | 17.0µs | `cmake_parse_arguments`  |

##### `__check_type_size_impl`

|     % |    Time | Count |   Mean |    Max | Child                          |
| ----: | ------: | ----: | -----: | -----: | ------------------------------ |
| 98.0% | 812.7ms |    12 | 67.7ms | 93.0ms | `try_compile`                  |
|  0.9% |   7.7ms |    35 |  0.2ms |  2.6ms | `file`                         |
|  0.3% |   2.4ms |    12 |  0.2ms |  0.3ms | `cmake_check_common_init_args` |
|  0.1% |   1.2ms |   163 |  7.4µs |  0.1ms | `if`                           |
|  0.1% |   0.9ms |   147 |  6.2µs |  0.1ms | `set`                          |

##### `check_include_file_concat_curl`

|     % |    Time | Count |   Mean |     Max | Child                 |
| ----: | ------: | ----: | -----: | ------: | --------------------- |
| 99.9% | 744.2ms |    12 | 62.0ms | 102.5ms | `check_include_files` |
| <0.1% |   0.1ms |    12 |  7.1µs |  37.0µs | `if`                  |
| <0.1% |   0.1ms |    11 |  7.1µs |  13.0µs | `list`                |

##### `check_include_files`

|     % |    Time | Count |   Mean |     Max | Child                                  |
| ----: | ------: | ----: | -----: | ------: | -------------------------------------- |
| 98.9% | 736.1ms |    12 | 61.3ms | 101.9ms | `try_compile`                          |
|  0.2% |   1.3ms |    12 |  0.1ms |   0.2ms | `cmake_check_common_init_compile_args` |
|  0.1% |   1.0ms |   108 |  8.8µs |   0.2ms | `if`                                   |
|  0.1% |   0.8ms |    12 |  0.1ms |   0.1ms | `cmake_check_common_cleanup`           |
|  0.1% |   0.7ms |   117 |  5.7µs |  25.0µs | `string`                               |

##### `cmake_check_source_compiles`

|     % |    Time | Count |   Mean |    Max | Child                          |
| ----: | ------: | ----: | -----: | -----: | ------------------------------ |
| 99.2% | 418.7ms |     7 | 59.8ms | 80.8ms | `try_compile`                  |
|  0.3% |   1.4ms |     7 |  0.2ms |  0.2ms | `cmake_check_common_init_args` |
|  0.1% |   0.4ms |    56 |  6.4µs | 21.0µs | `if`                           |
|  0.1% |   0.3ms |    56 |  4.8µs | 23.0µs | `set`                          |
|  0.1% |   0.3ms |    14 | 18.0µs | 30.0µs | `message`                      |

##### `generate`

|    % |  Time | Count |   Mean |   Max | Child                                  |
| ---: | ----: | ----: | -----: | ----: | -------------------------------------- |
| 0.7% | 2.7ms | 1,028 |  2.6µs | 0.2ms | `Threads::Threads`                     |
| 0.7% | 2.5ms |   960 |  2.6µs | 0.1ms | `libcurl_shared`                       |
| 0.6% | 2.4ms |   132 | 18.3µs | 0.2ms | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`      |
| 0.6% | 2.1ms |   711 |  3.0µs | 0.2ms | `(unnamed)`                            |
| 0.3% | 1.3ms |   136 |  9.4µs | 0.1ms | `$<BUILD_INTERFACE:/src/curl/include>` |

##### `include`

|     % |    Time | Count |   Mean |    Max | Child                     |
| ----: | ------: | ----: | -----: | -----: | ------------------------- |
| 57.5% | 206.0ms |     3 | 68.7ms | 81.2ms | `check_c_source_compiles` |
| 19.8% |  71.0ms |     1 | 71.0ms | 71.0ms | `check_type_size`         |
|  3.9% |  14.0ms |    67 |  0.2ms |  2.6ms | `include`                 |
|  1.2% |   4.2ms |     2 |  2.1ms |  2.2ms | `cpack_encode_variables`  |
|  0.8% |   2.9ms |     1 |  2.9ms |  2.9ms | `__compiler_gnu`          |

##### `check_c_source_compiles`

|      % |    Time | Count |   Mean |    Max | Child                         |
| -----: | ------: | ----: | -----: | -----: | ----------------------------- |
| 100.0% | 268.4ms |     4 | 67.1ms | 81.2ms | `cmake_check_source_compiles` |

##### `find_package`

|     % |   Time | Count |   Mean |    Max | Child                 |
| ----: | -----: | ----: | -----: | -----: | --------------------- |
| 32.6% | 71.5ms |     8 |  8.9ms | 20.4ms | `pkg_check_modules`   |
| 28.5% | 62.5ms |     1 | 62.5ms | 62.5ms | `_threads_check_libc` |
| 21.5% | 47.2ms |     8 |  5.9ms | 10.9ms | `find_package`        |
|  9.4% | 20.6ms |    23 |  0.9ms |  1.5ms | `include`             |
|  7.2% | 15.7ms |     9 |  1.7ms |  5.6ms | `execute_process`     |

##### `project`

|     % |   Time | Count |   Mean |    Max | Child                          |
| ----: | -----: | ----: | -----: | -----: | ------------------------------ |
| 48.1% | 78.4ms |     1 | 78.4ms | 78.4ms | `cmake_determine_compiler_abi` |
| 34.4% | 56.0ms |     1 | 56.0ms | 56.0ms | `cmake_determine_compiler_id`  |
| 12.1% | 19.6ms |    24 |  0.8ms |  3.9ms | `include`                      |
|  1.0% |  1.7ms |     2 |  0.8ms |  1.3ms | `execute_process`              |
|  1.0% |  1.6ms |     1 |  1.6ms |  1.6ms | `_cmake_find_compiler_sysroot` |

##### `check_struct_has_member`

|     % |    Time | Count |   Mean |    Max | Child                   |
| ----: | ------: | ----: | -----: | -----: | ----------------------- |
| 99.8% | 154.0ms |     3 | 51.3ms | 56.5ms | `check_source_compiles` |
| <0.1% |   0.1ms |     9 |  6.4µs | 21.0µs | `set`                   |
| <0.1% |  33.0µs |     6 |  5.5µs |  7.0µs | `if`                    |
| <0.1% |  31.0µs |     3 | 10.3µs | 22.0µs | `foreach`               |
| <0.1% |  21.0µs |     3 |  7.0µs |  8.0µs | `string`                |

##### `check_source_compiles`

|     % |    Time | Count |   Mean |    Max | Child                         |
| ----: | ------: | ----: | -----: | -----: | ----------------------------- |
| 99.8% | 153.7ms |     3 | 51.2ms | 56.2ms | `cmake_check_source_compiles` |

##### `curl_openssl_check_exists`

|     % |   Time | Count |   Mean |    Max | Child                    |
| ----: | -----: | ----: | -----: | -----: | ------------------------ |
| 53.2% | 79.6ms |     1 | 79.6ms | 79.6ms | `check_symbol_exists`    |
| 46.2% | 69.2ms |     1 | 69.2ms | 69.2ms | `check_function_exists`  |
|  0.2% |  0.3ms |    14 | 18.0µs |  0.2ms | `if`                     |
|  0.2% |  0.2ms |     2 |  0.1ms |  0.1ms | `cmake_push_check_state` |
|  0.1% |  0.2ms |     2 |  0.1ms |  0.1ms | `cmake_pop_check_state`  |

##### `add_subdirectory`

|     % |   Time | Count |   Mean |    Max | Child                   |
| ----: | -----: | ----: | -----: | -----: | ----------------------- |
| 52.6% | 59.3ms |    10 |  5.9ms | 46.7ms | `add_subdirectory`      |
| 29.0% | 32.7ms |     2 | 16.3ms | 26.5ms | `curl_add_manual_pages` |
| 11.2% | 12.7ms |   133 |  0.1ms |  2.5ms | `file`                  |
|  7.0% |  7.9ms |   664 | 12.0µs |  1.5ms | `list`                  |
|  6.0% |  6.8ms |   139 | 48.8µs |  0.2ms | `add_executable`        |

##### `cmake_determine_compiler_abi`

|     % |   Time | Count |   Mean |    Max | Child                               |
| ----: | -----: | ----: | -----: | -----: | ----------------------------------- |
| 69.6% | 54.5ms |     1 | 54.5ms | 54.5ms | `try_compile`                       |
| 18.7% | 14.6ms |     1 | 14.6ms | 14.6ms | `cmake_parse_implicit_link_info2`   |
|  7.4% |  5.8ms |     1 |  5.8ms |  5.8ms | `cmake_parse_implicit_include_info` |
|  1.8% |  1.4ms |     1 |  1.4ms |  1.4ms | `cmake_determine_linker_id`         |
|  0.6% |  0.5ms |     1 |  0.5ms |  0.5ms | `file`                              |

##### `pkg_check_modules`

|     % |   Time | Count |   Mean |    Max | Child                         |
| ----: | -----: | ----: | -----: | -----: | ----------------------------- |
| 96.3% | 68.9ms |     8 |  8.6ms | 20.0ms | `_pkg_check_modules_internal` |
|  2.4% |  1.7ms |     8 |  0.2ms |  0.3ms | `_pkgconfig_parse_options`    |
|  0.4% |  0.3ms |    11 | 24.0µs | 37.0µs | `_pkgconfig_set`              |
|  0.3% |  0.2ms |    16 | 14.2µs | 27.0µs | `if`                          |

##### `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|     % |  Time | Count |   Mean |   Max | Child      |
| ----: | ----: | ----: | -----: | ----: | ---------- |
| 64.1% | 1.5ms |   132 | 11.7µs | 0.2ms | `$<BOOL:>` |

##### `$<BOOL:>`

|     % |  Time | Count |  Mean |   Max | Child  |
| ----: | ----: | ----: | ----: | ----: | ------ |
| 45.6% | 0.7ms |   132 | 5.3µs | 0.2ms | `BOOL` |

##### `$<BUILD_INTERFACE:/src/curl/include>`

|     % |  Time | Count |  Mean |    Max | Child             |
| ----: | ----: | ----: | ----: | -----: | ----------------- |
| 40.1% | 0.5ms |   136 | 3.8µs | 32.0µs | `BUILD_INTERFACE` |

#### Longest instances

Instances of each span with the most time.

##### `configure`

|      % |  Time | Start | Thread      |
| -----: | ----: | ----: | ----------- |
| 100.0% | 9.26s |   0ms | `(unnamed)` |

##### `try_compile`

|    % |    Time | Start | Thread      | Attributes                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ---: | ------: | ----: | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5% | 131.3ms | 5.80s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:171, functionArgs=HAVE_FREEADDRINFO SOURCE_FROM_VAR CheckSymbolExists.c _CSE_SOURCE COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CSE_ADD_LINK_OPTIONS} ${_CSE_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSE_EXTRA_CMAKE_ARGUMENTS} -DCMAKE_SKIP_RPATH:BOOL=${CMAKE_SKIP_RPATH} ${_CSE_INCLUDE_DIRECTORIES} ${_CSE_LINK_DIRECTORIES}` |
| 1.2% | 101.9ms | 1.23s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckIncludeFiles.cmake:184, functionArgs=HAVE_SYS_SELECT_H SOURCE_FROM_VAR ${src} _src_content COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CIF_ADD_LINK_OPTIONS} ${_CIF_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CIF_INCLUDE_DIRECTORIES} ${_CIF_LINK_DIRECTORIES}`                                                                                       |
| 1.2% | 100.4ms | 5.70s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:171, functionArgs=HAVE_GETIFADDRS SOURCE_FROM_VAR CheckSymbolExists.c _CSE_SOURCE COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CSE_ADD_LINK_OPTIONS} ${_CSE_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSE_EXTRA_CMAKE_ARGUMENTS} -DCMAKE_SKIP_RPATH:BOOL=${CMAKE_SKIP_RPATH} ${_CSE_INCLUDE_DIRECTORIES} ${_CSE_LINK_DIRECTORIES}`   |
| 1.1% |  99.6ms | 5.60s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:171, functionArgs=HAVE_GETADDRINFO SOURCE_FROM_VAR CheckSymbolExists.c _CSE_SOURCE COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CSE_ADD_LINK_OPTIONS} ${_CSE_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSE_EXTRA_CMAKE_ARGUMENTS} -DCMAKE_SKIP_RPATH:BOOL=${CMAKE_SKIP_RPATH} ${_CSE_INCLUDE_DIRECTORIES} ${_CSE_LINK_DIRECTORIES}`  |
| 1.1% |  96.7ms | 5.41s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:171, functionArgs=HAVE_SIGACTION SOURCE_FROM_VAR CheckSymbolExists.c _CSE_SOURCE COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CSE_ADD_LINK_OPTIONS} ${_CSE_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSE_EXTRA_CMAKE_ARGUMENTS} -DCMAKE_SKIP_RPATH:BOOL=${CMAKE_SKIP_RPATH} ${_CSE_INCLUDE_DIRECTORIES} ${_CSE_LINK_DIRECTORIES}`    |

##### `check_symbol_exists`

|    % |    Time | Start | Thread      | Attributes                                                                                                             |
| ---: | ------: | ----: | ----------- | ---------------------------------------------------------------------------------------------------------------------- |
| 5.7% | 132.7ms | 5.80s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1657, functionArgs=freeaddrinfo ${CURL_INCLUDES} HAVE_FREEADDRINFO`                 |
| 4.3% | 101.4ms | 5.70s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1656, functionArgs=getifaddrs ${CURL_INCLUDES};stdlib.h HAVE_GETIFADDRS`            |
| 4.3% | 100.4ms | 5.60s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1655, functionArgs=getaddrinfo ${CURL_INCLUDES};stdlib.h;string.h HAVE_GETADDRINFO` |
| 4.2% |  97.6ms | 5.41s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1653, functionArgs=sigaction signal.h HAVE_SIGACTION`                               |
| 3.9% |  91.9ms | 5.16s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1649, functionArgs=gethostname ${CURL_INCLUDES} HAVE_GETHOSTNAME`                   |

##### `__check_symbol_exists_impl`

|    % |    Time | Start | Thread      | Attributes                                                                                                                                                                                                                                                                                                   |
| ---: | ------: | ----: | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 5.7% | 132.4ms | 5.80s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:99, functionArgs=CheckSymbolExists.c freeaddrinfo sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/tcp.h;netinet/udp.h;unistd.h HAVE_FREEADDRINFO`                 |
| 4.3% | 101.2ms | 5.70s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:99, functionArgs=CheckSymbolExists.c getifaddrs sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/tcp.h;netinet/udp.h;unistd.h;stdlib.h HAVE_GETIFADDRS`            |
| 4.3% | 100.2ms | 5.60s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:99, functionArgs=CheckSymbolExists.c getaddrinfo sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/tcp.h;netinet/udp.h;unistd.h;stdlib.h;string.h HAVE_GETADDRINFO` |
| 4.2% |  97.3ms | 5.41s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:99, functionArgs=CheckSymbolExists.c sigaction signal.h HAVE_SIGACTION`                                                                                                                                                                 |
| 3.9% |  91.7ms | 5.16s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:99, functionArgs=CheckSymbolExists.c gethostname sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/tcp.h;netinet/udp.h;unistd.h HAVE_GETHOSTNAME`                   |

##### `check_function_exists`

|    % |   Time | Start | Thread      | Attributes                                                                        |
| ---: | -----: | ----: | ----------- | --------------------------------------------------------------------------------- |
| 5.5% | 95.3ms | 6.40s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1664, functionArgs=setrlimit HAVE_SETRLIMIT`   |
| 5.3% | 91.0ms | 4.51s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1640, functionArgs=getpass_r HAVE_GETPASS_R`   |
| 5.2% | 89.9ms | 6.31s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1663, functionArgs=setlocale HAVE_SETLOCALE`   |
| 5.2% | 89.2ms | 4.67s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1642, functionArgs=getpwuid_r HAVE_GETPWUID_R` |
| 4.8% | 82.6ms | 5.94s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1658, functionArgs=pipe HAVE_PIPE`             |

##### `check_include_file`

|    % |   Time | Start | Thread      | Attributes                                                                                |
| ---: | -----: | ----: | ----------- | ----------------------------------------------------------------------------------------- |
| 6.5% | 94.3ms | 1.48s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1540, functionArgs=sys/un.h HAVE_SYS_UN_H`             |
| 5.6% | 81.7ms | 1.01s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1534, functionArgs=sys/param.h HAVE_SYS_PARAM_H`       |
| 5.3% | 77.3ms | 1.15s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1536, functionArgs=sys/resource.h HAVE_SYS_RESOURCE_H` |
| 5.0% | 73.0ms | 2.79s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1566, functionArgs=utime.h HAVE_UTIME_H`               |
| 5.0% | 72.6ms | 1.86s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1548, functionArgs=linux/tcp.h HAVE_LINUX_TCP_H`       |

##### `curl_internal_test`

|    % |   Time | Start | Thread      | Attributes                                                                     |
| ---: | -----: | ----: | ----------- | ------------------------------------------------------------------------------ |
| 7.3% | 84.7ms | 7.63s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1734, functionArgs=${_curl_test}`           |
| 6.9% | 79.5ms | 8.20s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1744, functionArgs=${_curl_test}_REENTRANT` |
| 6.8% | 78.5ms | 7.90s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1734, functionArgs=${_curl_test}`           |
| 6.7% | 77.7ms | 7.43s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1734, functionArgs=${_curl_test}`           |
| 6.6% | 75.6ms | 7.71s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1734, functionArgs=${_curl_test}`           |

##### `check_type_size`

|     % |    Time | Start | Thread      | Attributes                                                                            |
| ----: | ------: | ----: | ----------- | ------------------------------------------------------------------------------------- |
| 20.2% | 193.2ms | 2.87s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1587, functionArgs=size_t SIZEOF_SIZE_T`           |
| 10.1% |  96.7ms | 7.33s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1713, functionArgs=sa_family_t SIZEOF_SA_FAMILY_T` |
|  9.2% |  88.2ms | 3.06s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1588, functionArgs=ssize_t SIZEOF_SSIZE_T`         |
|  8.7% |  83.0ms | 8.34s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1773, functionArgs=off_t SIZEOF_OFF_T`             |
|  7.6% |  72.8ms | 3.31s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1592, functionArgs=time_t SIZEOF_TIME_T`           |

##### `__check_type_size_impl`

|     % |   Time | Start | Thread      | Attributes                                                                                                                                                                                                                   |
| ----: | -----: | ----: | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11.6% | 96.4ms | 7.33s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:476, functionArgs=${TYPE} ${VARIABLE} ${_CHECK_TYPE_SIZE_RESULT_VARIABLE} ${_map_file} ${_CHECK_TYPE_SIZE_BUILTIN_TYPES_ONLY} ${_CHECK_TYPE_SIZE_LANGUAGE}` |
| 10.6% | 87.9ms | 3.06s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:476, functionArgs=${TYPE} ${VARIABLE} ${_CHECK_TYPE_SIZE_RESULT_VARIABLE} ${_map_file} ${_CHECK_TYPE_SIZE_BUILTIN_TYPES_ONLY} ${_CHECK_TYPE_SIZE_LANGUAGE}` |
| 10.0% | 82.7ms | 8.35s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:476, functionArgs=${TYPE} ${VARIABLE} ${_CHECK_TYPE_SIZE_RESULT_VARIABLE} ${_map_file} ${_CHECK_TYPE_SIZE_BUILTIN_TYPES_ONLY} ${_CHECK_TYPE_SIZE_LANGUAGE}` |
|  8.7% | 72.4ms | 3.31s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:476, functionArgs=${TYPE} ${VARIABLE} ${_CHECK_TYPE_SIZE_RESULT_VARIABLE} ${_map_file} ${_CHECK_TYPE_SIZE_BUILTIN_TYPES_ONLY} ${_CHECK_TYPE_SIZE_LANGUAGE}` |
|  8.6% | 71.0ms | 2.99s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:476, functionArgs=${TYPE} ${VARIABLE} ${_CHECK_TYPE_SIZE_RESULT_VARIABLE} ${_map_file} ${_CHECK_TYPE_SIZE_BUILTIN_TYPES_ONLY} ${_CHECK_TYPE_SIZE_LANGUAGE}` |

##### `check_include_file_concat_curl`

|     % |    Time | Start | Thread      | Attributes                                                                            |
| ----: | ------: | ----: | ----------- | ------------------------------------------------------------------------------------- |
| 13.8% | 102.5ms | 1.23s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1537, functionArgs=sys/select.h HAVE_SYS_SELECT_H` |
| 11.2% |  83.1ms | 1.77s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1547, functionArgs=libgen.h HAVE_LIBGEN_H`         |
| 10.6% |  78.6ms | 1.40s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1539, functionArgs=sys/types.h HAVE_SYS_TYPES_H`   |
|  8.8% |  65.7ms | 2.10s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1552, functionArgs=netinet/in.h HAVE_NETINET_IN_H` |
|  8.0% |  59.5ms | 1.60s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1543, functionArgs=arpa/inet.h HAVE_ARPA_INET_H`   |

##### `check_include_files`

|     % |    Time | Start | Thread      | Attributes                                                                                               |
| ----: | ------: | ----: | ----------- | -------------------------------------------------------------------------------------------------------- |
| 13.8% | 102.5ms | 1.23s | `(unnamed)` | `location=/src/curl/CMake/Macros.cmake:31, functionArgs=${CURL_INCLUDES};sys/select.h HAVE_SYS_SELECT_H` |
| 11.2% |  83.1ms | 1.77s | `(unnamed)` | `location=/src/curl/CMake/Macros.cmake:31, functionArgs=${CURL_INCLUDES};libgen.h HAVE_LIBGEN_H`         |
| 10.6% |  78.6ms | 1.40s | `(unnamed)` | `location=/src/curl/CMake/Macros.cmake:31, functionArgs=${CURL_INCLUDES};sys/types.h HAVE_SYS_TYPES_H`   |
|  8.8% |  65.7ms | 2.10s | `(unnamed)` | `location=/src/curl/CMake/Macros.cmake:31, functionArgs=${CURL_INCLUDES};netinet/in.h HAVE_NETINET_IN_H` |
|  8.0% |  59.4ms | 1.60s | `(unnamed)` | `location=/src/curl/CMake/Macros.cmake:31, functionArgs=${CURL_INCLUDES};arpa/inet.h HAVE_ARPA_INET_H`   |

##### `cmake_check_source_compiles`

|     % |   Time |   Start | Thread      | Attributes                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----: | -----: | ------: | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 19.2% | 81.2ms |   8.97s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckCSourceCompiles.cmake:103, functionArgs=C #undef inline     #ifndef _WIN32     #include <sys/socket.h>     #include <sys/time.h>     #endif       #include <netdb.h>     int main(void)     {     #ifndef h_errno       #error force compilation error     #endif       return 0;     } HAVE_H_ERRNO `                                                                                              |
| 15.4% | 65.0ms |   9.05s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckCSourceCompiles.cmake:103, functionArgs=C #undef inline       #include <sys/types.h>     #include <sys/time.h>     #include <time.h>     int main(void)     {       struct timespec ts;       (void)clock_gettime(CLOCK_MONOTONIC_RAW, &ts);       return 0;     } HAVE_CLOCK_GETTIME_MONOTONIC_RAW `                                                                                               |
| 14.8% | 62.5ms | 188.6ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckCSourceCompiles.cmake:103, functionArgs=C #include <pthread.h>  static void* test_func(void* data) {   return data; }  int main(void) {   pthread_t thread;   pthread_create(&thread, NULL, test_func, NULL);   pthread_detach(thread);   pthread_cancel(thread);   pthread_join(thread, NULL);   pthread_atfork(NULL, NULL, NULL);   pthread_exit(NULL);    return 0; }  CMAKE_HAVE_LIBC_PTHREAD ` |
| 14.2% | 59.8ms |   8.91s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckCSourceCompiles.cmake:103, functionArgs=C #undef inline   #ifdef _MSC_VER   #include <winsock2.h>   #endif   #ifndef _WIN32   #include <sys/time.h>   #endif   #include <time.h>   int main(void)   {     struct timeval ts;     ts.tv_sec  = 0;     ts.tv_usec = 0;     (void)ts;     return 0;   } HAVE_STRUCT_TIMEVAL `                                                                          |
| 13.3% | 56.2ms | 799.0ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckSourceCompiles.cmake:212, functionArgs=${_lang} ${_source} ${_var} ${ARGN}`                                                                                                                                                                                                                                                                                                                         |

##### `generate`

|      % |    Time | Start | Thread      |
| -----: | ------: | ----: | ----------- |
| 100.0% | 375.7ms | 9.26s | `(unnamed)` |

##### `include`

|     % |    Time |   Start | Thread      | Attributes                                                                                                                                                                                                                   |
| ----: | ------: | ------: | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 77.9% | 278.9ms |   8.84s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1828, functionArgs=CMake/OtherTests.cmake`                                                                                                                                                |
|  3.3% |  11.8ms |   9.25s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:2473, functionArgs=CPack`                                                                                                                                                                 |
|  1.7% |   6.0ms |   9.12s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1924, functionArgs=GNUInstallDirs`                                                                                                                                                        |
|  1.1% |   4.0ms | 169.5ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:324, functionArgs=PickyWarnings`                                                                                                                                                          |
|  1.1% |   3.9ms | 164.6ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/Internal/CMakeCLinkerInformation.cmake:28, functionArgs=Platform/Linker/${CMAKE_EFFECTIVE_SYSTEM_NAME}-${CMAKE_C_COMPILER_LINKER_ID}-C OPTIONAL RESULT_VARIABLE _INCLUDED_FILE` |

##### `check_c_source_compiles`

|     % |   Time |   Start | Thread      | Attributes                                                                                                                                                                                                                                                                                                                                        |
| ----: | -----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 30.3% | 81.2ms |   8.97s | `(unnamed)` | `location=/src/curl/CMake/OtherTests.cmake:101, functionArgs=${_source_epilogue}     int main(void)     {     #ifndef h_errno       #error force compilation error     #endif       return 0;     } HAVE_H_ERRNO`                                                                                                                                 |
| 24.2% | 65.0ms |   9.05s | `(unnamed)` | `location=/src/curl/CMake/OtherTests.cmake:140, functionArgs=${_source_epilogue}     #include <sys/time.h>     #include <time.h>     int main(void)     {       struct timespec ts;       (void)clock_gettime(CLOCK_MONOTONIC_RAW, &ts);       return 0;     } HAVE_CLOCK_GETTIME_MONOTONIC_RAW`                                                  |
| 23.3% | 62.5ms | 188.6ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/FindThreads.cmake:160, functionArgs=${PTHREAD_C_CXX_TEST_SOURCE} CMAKE_HAVE_LIBC_PTHREAD`                                                                                                                                                                                                            |
| 22.3% | 59.8ms |   8.91s | `(unnamed)` | `location=/src/curl/CMake/OtherTests.cmake:54, functionArgs=${_source_epilogue}   #ifdef _MSC_VER   #include <winsock2.h>   #endif   #ifndef _WIN32   #include <sys/time.h>   #endif   #include <time.h>   int main(void)   {     struct timeval ts;     ts.tv_sec  = 0;     ts.tv_usec = 0;     (void)ts;     return 0;   } HAVE_STRUCT_TIMEVAL` |

##### `find_package`

|     % |   Time |   Start | Thread      | Attributes                                                                    |
| ----: | -----: | ------: | ----------- | ----------------------------------------------------------------------------- |
| 30.1% | 66.0ms | 187.3ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:627, functionArgs=Threads`                 |
| 11.7% | 25.6ms | 756.3ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1293, functionArgs=Libpsl MODULE REQUIRED` |
| 11.4% | 25.0ms | 405.1ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:816, functionArgs=OpenSSL REQUIRED`        |
| 10.6% | 23.3ms | 707.9ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1114, functionArgs=NGHTTP2 MODULE`         |
|  7.6% | 16.6ms | 782.0ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1303, functionArgs=Libssh2 MODULE`         |

##### `project`

|      % |    Time | Start | Thread      | Attributes                                                                                         |
| -----: | ------: | ----: | ----------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 162.8ms | 6.2ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:65, functionArgs=CURL VERSION ${_curl_version_sem} LANGUAGES C` |

##### `check_struct_has_member`

|     % |   Time |   Start | Thread      | Attributes                                                                                                                           |
| ----: | -----: | ------: | ----------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 36.7% | 56.6ms | 798.9ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1392, functionArgs=struct sockaddr_un sun_path sys/un.h USE_UNIX_SOCKETS`                         |
| 32.1% | 49.5ms | 306.3ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:680, functionArgs=struct sockaddr_in6 sin6_scope_id netinet/in.h HAVE_SOCKADDR_IN6_SIN6_SCOPE_ID` |
| 31.2% | 48.2ms | 355.8ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:681, functionArgs=struct sockaddr_in6 sin6_addr netinet/in.h HAVE_SOCKADDR_IN6_SIN6_ADDR`         |

##### `check_source_compiles`

|     % |   Time |   Start | Thread      | Attributes                                                                                                                                                       |
| ----: | -----: | ------: | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 36.7% | 56.5ms | 799.0ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckStructHasMember.cmake:161, functionArgs=C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} USE_UNIX_SOCKETS`                |
| 32.1% | 49.4ms | 306.4ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckStructHasMember.cmake:161, functionArgs=C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} HAVE_SOCKADDR_IN6_SIN6_SCOPE_ID` |
| 31.2% | 48.1ms | 355.9ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CheckStructHasMember.cmake:161, functionArgs=C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} HAVE_SOCKADDR_IN6_SIN6_ADDR`     |

##### `curl_openssl_check_exists`

|     % |   Time |   Start | Thread      | Attributes                                                                                                |
| ----: | -----: | ------: | ----------- | --------------------------------------------------------------------------------------------------------- |
| 53.4% | 80.0ms | 558.1ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1060, functionArgs=DES_ecb_encrypt openssl/des.h HAVE_DES_ECB_ENCRYPT` |
| 46.6% | 69.8ms | 638.1ms | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1063, functionArgs=SSL_set0_wbio HAVE_SSL_SET0_WBIO`                   |

##### `add_subdirectory`

|     % |   Time | Start | Thread      | Attributes                                                             |
| ----: | -----: | ----: | ----------- | ---------------------------------------------------------------------- |
| 43.5% | 49.1ms | 9.12s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1941, functionArgs=docs`            |
| 41.4% | 46.7ms | 9.12s | `(unnamed)` | `location=/src/curl/docs/CMakeLists.txt:26, functionArgs=libcurl`      |
| 37.7% | 42.6ms | 9.18s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1954, functionArgs=docs/examples`   |
| 33.9% | 38.2ms | 9.13s | `(unnamed)` | `location=/src/curl/docs/libcurl/CMakeLists.txt:87, functionArgs=opts` |
| 11.9% | 13.4ms | 9.22s | `(unnamed)` | `location=/src/curl/CMakeLists.txt:1958, functionArgs=tests`           |

##### `execute_process`

|     % |   Time |   Start | Thread      | Attributes                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ----: | -----: | ------: | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 34.7% | 34.9ms |  22.9ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CMakeDetermineCompilerId.cmake:983, functionArgs=COMMAND ${CMAKE_${lang}_COMPILER} ${CMAKE_${lang}_COMPILER_ID_ARG1} ${userflags} ${testflags} ${CMAKE_${lang}_COMPILER_ID_FLAGS_ALWAYS} ${src} WORKING_DIRECTORY ${CMAKE_${lang}_COMPILER_ID_DIR} OUTPUT_VARIABLE CMAKE_${lang}_COMPILER_ID_OUTPUT ERROR_VARIABLE CMAKE_${lang}_COMPILER_ID_OUTPUT RESULT_VARIABLE CMAKE_${lang}_COMPILER_ID_RESULT` |
|  5.5% |  5.6ms | 785.6ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:530, functionArgs=COMMAND ${PKG_CONFIG_EXECUTABLE} ${PKG_CONFIG_ARGN} --version OUTPUT_VARIABLE PkgConfig_VERSION OUTPUT_STRIP_TRAILING_WHITESPACE ERROR_VARIABLE _PKG_CONFIG_VERSION_ERROR ERROR_STRIP_TRAILING_WHITESPACE RESULT_VARIABLE _PKG_CONFIG_VERSION_RESULT`                                                                                                           |
|  4.0% |  4.1ms | 413.6ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:593, functionArgs=COMMAND ${PKG_CONFIG_EXECUTABLE} ${PKG_CONFIG_ARGN} --variable=prefix openssl OUTPUT_VARIABLE _pkgconfig_invoke_result RESULT_VARIABLE _pkgconfig_failed OUTPUT_STRIP_TRAILING_WHITESPACE`                                                                                                                                                                      |
|  4.0% |  4.0ms | 175.1ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/FindPerl.cmake:103, functionArgs=COMMAND ${PERL_EXECUTABLE} -V:version OUTPUT_VARIABLE PERL_VERSION_OUTPUT_VARIABLE RESULT_VARIABLE PERL_VERSION_RESULT_VARIABLE ERROR_QUIET OUTPUT_STRIP_TRAILING_WHITESPACE`                                                                                                                                                                                        |
|  3.9% |  4.0ms | 773.5ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:1108, functionArgs=COMMAND ${PKG_CONFIG_EXECUTABLE} ${PKG_CONFIG_ARGN} --libs libpsl OUTPUT_VARIABLE _pkgconfig_gcf_libs RESULT_VARIABLE _pkgconfig_gcf_libs_res OUTPUT_STRIP_TRAILING_WHITESPACE`                                                                                                                                                                                |

##### `cmake_determine_compiler_abi`

|      % |   Time |  Start | Thread      | Attributes                                                                                                                          |
| -----: | -----: | -----: | ----------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 78.4ms | 82.3ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/CMakeTestCCompiler.cmake:26, functionArgs=C ${CMAKE_ROOT}/Modules/CMakeCCompilerABI.c` |

##### `pkg_check_modules`

|     % |   Time |   Start | Thread      | Attributes                                                                                               |
| ----: | -----: | ------: | ----------- | -------------------------------------------------------------------------------------------------------- |
| 28.5% | 20.4ms | 761.4ms | `(unnamed)` | `location=/src/curl/CMake/FindLibpsl.cmake:43, functionArgs=_libpsl ${_libpsl_pc_requires}`              |
| 24.5% | 17.5ms | 713.4ms | `(unnamed)` | `location=/src/curl/CMake/FindNGHTTP2.cmake:44, functionArgs=_nghttp2 ${_nghttp2_pc_requires}`           |
| 22.9% | 16.4ms | 410.6ms | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/FindOpenSSL.cmake:297, functionArgs=_OPENSSL QUIET openssl` |
|  5.5% |  3.9ms | 540.2ms | `(unnamed)` | `location=/src/curl/CMake/FindBrotli.cmake:46, functionArgs=_brotli ${_brotli_pc_requires}`              |
|  5.2% |  3.7ms | 736.2ms | `(unnamed)` | `location=/src/curl/CMake/FindLDAP.cmake:45, functionArgs=_ldap ${_ldap_pc_requires}`                    |

##### `try_run`

|      % |   Time | Start | Thread      | Attributes                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| -----: | -----: | ----: | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 47.9ms | 8.65s | `(unnamed)` | `location=/opt/cmake/share/cmake-4.5/Modules/Internal/CheckSourceRuns.cmake:76, functionArgs=${_var}_EXITCODE ${_var}_COMPILED SOURCE_FROM_VAR src.${_SRC_EXT} _source COMPILE_DEFINITIONS -D${_var} ${CMAKE_REQUIRED_DEFINITIONS} ${_CSR_ADD_LINK_OPTIONS} ${_CSR_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSR_EXTRA_CMAKE_ARGUMENTS} -DCMAKE_SKIP_RPATH:BOOL=${CMAKE_SKIP_RPATH} ${_CSR_INCLUDE_DIRECTORIES} ${_CSR_LINK_DIRECTORIES}` |

##### `Threads::Threads`

|    % |   Time | Start | Thread      |
| ---: | -----: | ----: | ----------- |
| 6.2% |  0.2ms | 9.29s | `(unnamed)` |
| 1.7% | 46.0µs | 9.29s | `(unnamed)` |
| 1.4% | 37.0µs | 9.28s | `(unnamed)` |
| 1.3% | 35.0µs | 9.29s | `(unnamed)` |
| 0.9% | 24.0µs | 9.29s | `(unnamed)` |

##### `libcurl_shared`

|    % |   Time | Start | Thread      |
| ---: | -----: | ----: | ----------- |
| 2.2% |  0.1ms | 9.30s | `(unnamed)` |
| 1.5% | 37.0µs | 9.29s | `(unnamed)` |
| 1.4% | 36.0µs | 9.30s | `(unnamed)` |
| 1.4% | 34.0µs | 9.34s | `(unnamed)` |
| 1.1% | 28.0µs | 9.30s | `(unnamed)` |

##### `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|    % |   Time | Start | Thread      |
| ---: | -----: | ----: | ----------- |
| 8.5% |  0.2ms | 9.48s | `(unnamed)` |
| 1.9% | 45.0µs | 9.52s | `(unnamed)` |
| 1.7% | 42.0µs | 9.45s | `(unnamed)` |
| 1.7% | 40.0µs | 9.50s | `(unnamed)` |
| 1.5% | 37.0µs | 9.48s | `(unnamed)` |

##### `(unnamed)`

|    % |   Time | Start | Thread      |
| ---: | -----: | ----: | ----------- |
| 7.6% |  0.2ms | 9.53s | `(unnamed)` |
| 5.0% |  0.1ms | 9.41s | `(unnamed)` |
| 3.0% |  0.1ms | 9.61s | `(unnamed)` |
| 1.1% | 23.0µs | 9.54s | `(unnamed)` |
| 0.9% | 19.0µs | 9.62s | `(unnamed)` |

##### `$<BOOL:>`

|     % |   Time | Start | Thread      |
| ----: | -----: | ----: | ----------- |
| 12.8% |  0.2ms | 9.48s | `(unnamed)` |
|  1.8% | 28.0µs | 9.51s | `(unnamed)` |
|  1.8% | 28.0µs | 9.52s | `(unnamed)` |
|  1.7% | 26.0µs | 9.56s | `(unnamed)` |
|  1.6% | 24.0µs | 9.45s | `(unnamed)` |

##### `$<BUILD_INTERFACE:/src/curl/include>`

|    % |   Time | Start | Thread      |
| ---: | -----: | ----: | ----------- |
| 3.9% |  0.1ms | 9.57s | `(unnamed)` |
| 2.5% | 32.0µs | 9.54s | `(unnamed)` |
| 2.3% | 29.0µs | 9.61s | `(unnamed)` |
| 1.9% | 24.0µs | 9.47s | `(unnamed)` |
| 1.8% | 23.0µs | 9.42s | `(unnamed)` |

##### `TRUE`

|    % |   Time | Start | Thread      |
| ---: | -----: | ----: | ----------- |
| 1.7% | 17.0µs | 9.35s | `(unnamed)` |
| 1.7% | 17.0µs | 9.36s | `(unnamed)` |
| 1.7% | 17.0µs | 9.63s | `(unnamed)` |
| 1.5% | 15.0µs | 9.36s | `(unnamed)` |
| 1.1% | 11.0µs | 9.63s | `(unnamed)` |

##### `BOOL`

|     % |   Time | Start | Thread      |
| ----: | -----: | ----: | ----------- |
| 26.7% |  0.2ms | 9.48s | `(unnamed)` |
|  3.1% | 22.0µs | 9.51s | `(unnamed)` |
|  1.6% | 11.0µs | 9.44s | `(unnamed)` |
|  1.3% |  9.0µs | 9.45s | `(unnamed)` |
|  1.3% |  9.0µs | 9.48s | `(unnamed)` |

##### `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>`

|    % |   Time | Start | Thread      |
| ---: | -----: | ----: | ----------- |
| 5.3% | 35.0µs | 9.57s | `(unnamed)` |
| 3.6% | 24.0µs | 9.51s | `(unnamed)` |
| 3.5% | 23.0µs | 9.43s | `(unnamed)` |
| 3.5% | 23.0µs | 9.46s | `(unnamed)` |
| 1.8% | 12.0µs | 9.60s | `(unnamed)` |

##### `BUILD_INTERFACE`

|    % |   Time | Start | Thread      |
| ---: | -----: | ----: | ----------- |
| 6.2% | 32.0µs | 9.57s | `(unnamed)` |
| 4.5% | 23.0µs | 9.61s | `(unnamed)` |
| 3.7% | 19.0µs | 9.47s | `(unnamed)` |
| 2.1% | 11.0µs | 9.43s | `(unnamed)` |
| 1.6% |  8.0µs | 9.61s | `(unnamed)` |

##### `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|     % |   Time | Start | Thread      |
| ----: | -----: | ----: | ----------- |
| 14.4% |  0.1ms | 9.27s | `(unnamed)` |
|  6.5% | 33.0µs | 9.27s | `(unnamed)` |
|  2.0% | 10.0µs | 9.27s | `(unnamed)` |
|  1.8% |  9.0µs | 9.27s | `(unnamed)` |
|  1.6% |  8.0µs | 9.27s | `(unnamed)` |

##### `$<INSTALL_INTERFACE:include>`

|    % |   Time | Start | Thread      |
| ---: | -----: | ----: | ----------- |
| 7.6% | 34.0µs | 9.43s | `(unnamed)` |
| 5.6% | 25.0µs | 9.48s | `(unnamed)` |
| 4.7% | 21.0µs | 9.57s | `(unnamed)` |
| 2.2% | 10.0µs | 9.50s | `(unnamed)` |
| 1.8% |  8.0µs | 9.61s | `(unnamed)` |

##### `/usr/include`

|     % |   Time |   Start | Thread      |
| ----: | -----: | ------: | ----------- |
| 28.1% |  0.1ms | 463.2ms | `(unnamed)` |
| 12.8% | 43.0µs |   9.42s | `(unnamed)` |
|  2.4% |  8.0µs | 500.3ms | `(unnamed)` |
|  2.4% |  8.0µs |   9.42s | `(unnamed)` |
|  1.8% |  6.0µs | 559.7ms | `(unnamed)` |

##### `ZLIB::ZLIB`

|     % |   Time | Start | Thread      |
| ----: | -----: | ----: | ----------- |
| 17.7% |  0.1ms | 9.29s | `(unnamed)` |
| 12.0% | 40.0µs | 9.34s | `(unnamed)` |
|  3.0% | 10.0µs | 9.34s | `(unnamed)` |
|  1.5% |  5.0µs | 9.29s | `(unnamed)` |
|  1.5% |  5.0µs | 9.29s | `(unnamed)` |

##### `OpenSSL::Crypto`

|    % |   Time |   Start | Thread      |
| ---: | -----: | ------: | ----------- |
| 4.6% | 15.0µs |   9.28s | `(unnamed)` |
| 2.8% |  9.0µs | 500.8ms | `(unnamed)` |
| 2.4% |  8.0µs | 639.2ms | `(unnamed)` |
| 1.8% |  6.0µs | 500.6ms | `(unnamed)` |
| 1.5% |  5.0µs | 500.6ms | `(unnamed)` |

##### `CURL::OpenSSL_Crypto`

|     % |  Time | Start | Thread      |
| ----: | ----: | ----: | ----------- |
| 18.8% | 0.1ms | 9.30s | `(unnamed)` |
|  3.0% | 9.0µs | 9.28s | `(unnamed)` |
|  1.7% | 5.0µs | 9.29s | `(unnamed)` |
|  1.7% | 5.0µs | 9.29s | `(unnamed)` |
|  1.7% | 5.0µs | 9.29s | `(unnamed)` |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                    |
| ----: | ----: | ----------------------- |
| 23.6% | 7,664 | `if`                    |
| 17.5% | 5,665 | `set`                   |
|  8.1% | 2,616 | `string`                |
|  7.7% | 2,499 | `list`                  |
|  4.3% | 1,383 | `unset`                 |
|  3.2% | 1,028 | `Threads::Threads`      |
|  3.0% |   960 | `libcurl_shared`        |
|  2.2% |   711 | `(unnamed)`             |
|  1.7% |   552 | `math`                  |
|  1.4% |   469 | `TRUE`                  |
|  1.2% |   376 | `foreach`               |
|  1.0% |   332 | `message`               |
|  0.7% |   243 | `file`                  |
|  0.7% |   220 | `macro`                 |
|  0.6% |   208 | `_pkgconfig_unset`      |
|  0.6% |   206 | `include`               |
|  0.6% |   191 | `function`              |
|  0.5% |   158 | `set_target_properties` |
|  0.5% |   156 | `cmake_path`            |
|  0.4% |   143 | `mark_as_advanced`      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|    % | Count | Span                                                                |
| ---: | ----: | ------------------------------------------------------------------- |
| 3.2% | 1,028 | `Threads::Threads`                                                  |
| 3.0% |   960 | `libcurl_shared`                                                    |
| 2.2% |   711 | `(unnamed)`                                                         |
| 1.4% |   469 | `TRUE`                                                              |
| 0.4% |   141 | `try_compile`                                                       |
| 0.4% |   136 | `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>` |
| 0.4% |   136 | `$<INSTALL_INTERFACE:include>`                                      |
| 0.4% |   136 | `$<BUILD_INTERFACE:/src/curl/include>`                              |
| 0.4% |   136 | `BUILD_INTERFACE`                                                   |
| 0.4% |   132 | `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                    |
| 0.4% |   132 | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                                   |
| 0.4% |   132 | `$<BOOL:>`                                                          |
| 0.4% |   132 | `BOOL`                                                              |
| 0.4% |   119 | `OpenSSL::Crypto`                                                   |
| 0.3% |    97 | `ZLIB::ZLIB`                                                        |
| 0.3% |    95 | `OpenSSL::SSL`                                                      |
| 0.3% |    95 | `CURL::nghttp2`                                                     |
| 0.3% |    95 | `CURL::libpsl`                                                      |
| 0.3% |    95 | `CURL::OpenSSL_Crypto`                                              |
| 0.3% |    95 | `CURL::ZLIB`                                                        |

##### Script

|     % | Count | Span                                    |
| ----: | ----: | --------------------------------------- |
| 23.6% | 7,664 | `if`                                    |
| 17.5% | 5,665 | `set`                                   |
|  8.1% | 2,616 | `string`                                |
|  7.7% | 2,499 | `list`                                  |
|  4.3% | 1,383 | `unset`                                 |
|  1.7% |   552 | `math`                                  |
|  1.2% |   376 | `foreach`                               |
|  1.0% |   332 | `message`                               |
|  0.7% |   220 | `macro`                                 |
|  0.6% |   208 | `_pkgconfig_unset`                      |
|  0.6% |   206 | `include`                               |
|  0.6% |   191 | `function`                              |
|  0.5% |   158 | `set_target_properties`                 |
|  0.5% |   156 | `cmake_path`                            |
|  0.4% |   143 | `mark_as_advanced`                      |
|  0.4% |   142 | `add_dependencies`                      |
|  0.4% |   142 | `target_link_libraries`                 |
|  0.4% |   139 | `target_compile_definitions`            |
|  0.4% |   139 | `add_executable`                        |
|  0.4% |   118 | `cmake_check_common_init_compile_flags` |

##### Other

|    % | Count | Span              |
| ---: | ----: | ----------------- |
| 0.2% |    49 | `execute_process` |
