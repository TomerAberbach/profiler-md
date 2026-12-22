# Trace diff

Recorded 32,427 → 32,466 events (+39, +0.1%) over 9.64s → 10.26s (+617.60ms, +6.4%).

| Category    | Change |     Delta |             % |              Time |           Count |
| ----------- | -----: | --------: | ------------: | ----------------: | --------------: |
| Compilation |  +5.8% | +528.03ms | 94.6% → 94.0% |     9.12s → 9.65s |   6,456 → 6,460 |
| Script      | +17.8% |  +68.39ms |   4.0% → 4.4% | 383.5ms → 451.9ms | 25,602 → 25,639 |
| Other       |  +4.2% |   +4.27ms |          1.0% | 100.4ms → 104.7ms |              49 |
| I/O         | +42.9% |  +16.90ms |   0.4% → 0.5% |   39.4ms → 56.3ms |       320 → 318 |

## Threads

Threads with the largest change in time in spans.

| Change |     Delta |      % |           Time |           Count | Thread      |
| -----: | --------: | -----: | -------------: | --------------: | ----------- |
|  +6.4% | +617.59ms | 100.0% | 9.64s → 10.26s | 32,427 → 32,466 | `(unnamed)` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Regressions

Thread spans with the largest increase in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time |         Count |              Mean |               Max | Span                          |
| ------: | --------: | ------------: | ----------------: | ------------: | ----------------: | ----------------: | ----------------------------- |
|   +2.9% | +255.43ms | 90.0% → 87.1% |     8.68s → 8.93s |     141 → 140 |   61.6ms → 63.8ms | 131.3ms → 132.5ms | `try_compile`                 |
|  +63.6% | +226.98ms |   3.7% → 5.7% | 356.8ms → 583.8ms |             1 | 356.8ms → 583.8ms | 356.8ms → 583.8ms | `generate`                    |
|  +83.7% |  +40.14ms |   0.5% → 0.9% |   47.9ms → 88.1ms |             1 |   47.9ms → 88.1ms |   47.9ms → 88.1ms | `try_run`                     |
|  +15.9% |   +7.88ms |   0.5% → 0.6% |   49.6ms → 57.4ms |         7,664 |     6.5µs → 7.5µs |     0.7ms → 0.5ms | `if`                          |
|  +14.0% |   +7.19ms |   0.5% → 0.6% |   51.5ms → 58.7ms |           206 |             0.3ms |     4.6ms → 3.8ms | `include`                     |
|  +24.9% |   +6.39ms |          0.3% |   25.7ms → 32.1ms |     243 → 241 |             0.1ms |     2.6ms → 3.5ms | `file`                        |
|  +18.8% |   +5.77ms |   0.3% → 0.4% |   30.7ms → 36.5ms | 5,665 → 5,669 |     5.4µs → 6.4µs |     0.4ms → 0.6ms | `set`                         |
|  +68.8% |   +5.45ms |          0.1% |    7.9ms → 13.4ms |            19 |     0.4ms → 0.7ms |     2.2ms → 4.1ms | `find_library`                |
| +171.8% |   +4.89ms |  <0.1% → 0.1% |     2.8ms → 7.7ms |            13 |     0.2ms → 0.6ms |     2.0ms → 5.3ms | `install`                     |
|  +25.6% |   +4.75ms |          0.2% |   18.6ms → 23.3ms |            16 |     1.2ms → 1.5ms |     8.2ms → 9.4ms | `add_subdirectory`            |
|   +4.2% |   +4.27ms |          1.0% | 100.4ms → 104.7ms |            49 |     2.0ms → 2.1ms |   34.9ms → 31.7ms | `execute_process`             |
| +100.1% |   +4.12ms |  <0.1% → 0.1% |     4.1ms → 8.2ms |       60 → 58 |             0.1ms |     0.5ms → 3.5ms | `check_include_file`          |
| +363.7% |   +2.97ms |         <0.1% |     0.8ms → 3.8ms |           156 |    5.2µs → 24.3µs |    13.0µs → 2.6ms | `cmake_path`                  |
|  +11.2% |   +2.75ms |          0.3% |   24.6ms → 27.4ms |            19 |     1.3ms → 1.4ms |     3.5ms → 3.6ms | `find_package`                |
|  +39.7% |   +2.60ms |          0.1% |     6.5ms → 9.1ms |     332 → 330 |   19.7µs → 27.7µs |     0.1ms → 0.5ms | `message`                     |
| +114.1% |   +2.49ms |         <0.1% |     2.2ms → 4.7ms |            15 |     0.1ms → 0.3ms |     0.4ms → 0.9ms | `configure_file`              |
|  +91.7% |   +2.20ms |         <0.1% |     2.4ms → 4.6ms |            35 |             0.1ms |     0.2ms → 1.0ms | `find_program`                |
| +327.2% |   +2.14ms |         <0.1% |     0.7ms → 2.8ms |            13 |     0.1ms → 0.2ms |     0.1ms → 1.1ms | `curl_transform_makefile_inc` |
|   +7.7% |   +1.96ms |          0.3% |   25.4ms → 27.3ms | 2,616 → 2,650 |    9.7µs → 10.3µs |     4.4ms → 1.1ms | `string`                      |
|  +56.4% |   +1.89ms |  <0.1% → 0.1% |     3.3ms → 5.2ms |            12 |     0.3ms → 0.4ms |     1.2ms → 2.6ms | `__check_type_size_impl`      |

##### Compilation

|   Change |     Delta |             % |              Time |     Count |              Mean |               Max | Span                                                                |
| -------: | --------: | ------------: | ----------------: | --------: | ----------------: | ----------------: | ------------------------------------------------------------------- |
|    +2.9% | +255.43ms | 90.0% → 87.1% |     8.68s → 8.93s | 141 → 140 |   61.6ms → 63.8ms | 131.3ms → 132.5ms | `try_compile`                                                       |
|   +63.6% | +226.98ms |   3.7% → 5.7% | 356.8ms → 583.8ms |         1 | 356.8ms → 583.8ms | 356.8ms → 583.8ms | `generate`                                                          |
|   +83.7% |  +40.14ms |   0.5% → 0.9% |   47.9ms → 88.1ms |         1 |   47.9ms → 88.1ms |   47.9ms → 88.1ms | `try_run`                                                           |
|   +46.5% |   +1.16ms |         <0.1% |     2.5ms → 3.7ms |       960 |     2.6µs → 3.8µs |     0.1ms → 0.5ms | `libcurl_shared`                                                    |
|  +194.5% |   +0.98ms |         <0.1% |     0.5ms → 1.5ms |       132 |    3.8µs → 11.3µs |     0.1ms → 0.5ms | `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                    |
|  +177.7% |   +0.58ms |         <0.1% |     0.3ms → 0.9ms |       119 |     2.7µs → 7.6µs |    15.0µs → 0.6ms | `OpenSSL::Crypto`                                                   |
|   +19.7% |   +0.53ms |         <0.1% |     2.7ms → 3.2ms |     1,028 |     2.6µs → 3.1µs |     0.2ms → 0.4ms | `Threads::Threads`                                                  |
| +2388.2% |   +0.41ms |         <0.1% |    17.0µs → 0.4ms |         2 |     8.5µs → 0.2ms |    13.0µs → 0.4ms | `/src/curl/build/CMakeFiles/curl-ca-firefox`                        |
|   +44.6% |   +0.39ms |         <0.1% |     0.9ms → 1.3ms |       132 |     6.6µs → 9.5µs |    28.0µs → 0.1ms | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                                   |
|   +53.6% |   +0.38ms |         <0.1% |     0.7ms → 1.1ms |       132 |     5.3µs → 8.2µs |     0.2ms → 0.4ms | `BOOL`                                                              |
|   +32.3% |   +0.27ms |         <0.1% |     0.8ms → 1.1ms |       132 |     6.4µs → 8.4µs |   23.0µs → 42.0µs | `$<BOOL:>`                                                          |
|   +12.1% |   +0.26ms |         <0.1% |     2.1ms → 2.4ms |       711 |     3.0µs → 3.4µs |     0.2ms → 0.3ms | `(unnamed)`                                                         |
|   +37.6% |   +0.25ms |         <0.1% |     0.7ms → 0.9ms |       136 |     4.9µs → 6.7µs |    35.0µs → 0.1ms | `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>` |
|   +35.8% |   +0.16ms |         <0.1% |     0.4ms → 0.6ms |       136 |     3.3µs → 4.5µs |    34.0µs → 0.1ms | `$<INSTALL_INTERFACE:include>`                                      |
|   +30.5% |   +0.16ms |         <0.1% |     0.5ms → 0.7ms |       136 |     3.8µs → 4.9µs |    32.0µs → 0.2ms | `BUILD_INTERFACE`                                                   |
|   +13.3% |   +0.13ms |         <0.1% |     1.0ms → 1.2ms | 469 → 471 |     2.2µs → 2.4µs |    17.0µs → 0.1ms | `TRUE`                                                              |
|   +16.8% |   +0.13ms |         <0.1% |     0.8ms → 0.9ms |       136 |     5.6µs → 6.6µs |   29.0µs → 49.0µs | `$<BUILD_INTERFACE:/src/curl/include>`                              |
|   +32.2% |   +0.08ms |         <0.1% |     0.2ms → 0.3ms |        95 |     2.5µs → 3.4µs |     9.0µs → 0.1ms | `CURL::nghttp2`                                                     |
| +1040.0% |   +0.05ms |         <0.1% |     5.0µs → 0.1ms |         2 |    2.5µs → 28.5µs |     3.0µs → 0.1ms | `/src/curl/build/tests/CMakeFiles/test-am`                          |
| +1150.0% |  +46.00µs |         <0.1% |     4.0µs → 0.1ms |         2 |    2.0µs → 25.0µs |    2.0µs → 48.0µs | `/src/curl/build/docs/libcurl/opts/CURLMOPT_NETWORK_CHANGED.3`      |

##### Script

|  Change |   Delta |            % |            Time |         Count |            Mean |             Max | Span                                          |
| ------: | ------: | -----------: | --------------: | ------------: | --------------: | --------------: | --------------------------------------------- |
|  +15.9% | +7.88ms |  0.5% → 0.6% | 49.6ms → 57.4ms |         7,664 |   6.5µs → 7.5µs |   0.7ms → 0.5ms | `if`                                          |
|  +14.0% | +7.19ms |  0.5% → 0.6% | 51.5ms → 58.7ms |           206 |           0.3ms |   4.6ms → 3.8ms | `include`                                     |
|  +18.8% | +5.77ms |  0.3% → 0.4% | 30.7ms → 36.5ms | 5,665 → 5,669 |   5.4µs → 6.4µs |   0.4ms → 0.6ms | `set`                                         |
| +171.8% | +4.89ms | <0.1% → 0.1% |   2.8ms → 7.7ms |            13 |   0.2ms → 0.6ms |   2.0ms → 5.3ms | `install`                                     |
|  +25.6% | +4.75ms |         0.2% | 18.6ms → 23.3ms |            16 |   1.2ms → 1.5ms |   8.2ms → 9.4ms | `add_subdirectory`                            |
| +100.1% | +4.12ms | <0.1% → 0.1% |   4.1ms → 8.2ms |       60 → 58 |           0.1ms |   0.5ms → 3.5ms | `check_include_file`                          |
| +363.7% | +2.97ms |        <0.1% |   0.8ms → 3.8ms |           156 |  5.2µs → 24.3µs |  13.0µs → 2.6ms | `cmake_path`                                  |
|  +11.2% | +2.75ms |         0.3% | 24.6ms → 27.4ms |            19 |   1.3ms → 1.4ms |   3.5ms → 3.6ms | `find_package`                                |
|  +39.7% | +2.60ms |         0.1% |   6.5ms → 9.1ms |     332 → 330 | 19.7µs → 27.7µs |   0.1ms → 0.5ms | `message`                                     |
| +327.2% | +2.14ms |        <0.1% |   0.7ms → 2.8ms |            13 |   0.1ms → 0.2ms |   0.1ms → 1.1ms | `curl_transform_makefile_inc`                 |
|   +7.7% | +1.96ms |         0.3% | 25.4ms → 27.3ms | 2,616 → 2,650 |  9.7µs → 10.3µs |   4.4ms → 1.1ms | `string`                                      |
|  +56.4% | +1.89ms | <0.1% → 0.1% |   3.3ms → 5.2ms |            12 |   0.3ms → 0.4ms |   1.2ms → 2.6ms | `__check_type_size_impl`                      |
|  +20.1% | +1.37ms |         0.1% |   6.8ms → 8.1ms |           139 |  48.8µs → 0.1ms |   0.2ms → 0.3ms | `add_executable`                              |
|  +48.3% | +1.27ms |        <0.1% |   2.6ms → 3.9ms |     117 → 116 | 22.6µs → 33.7µs |   0.1ms → 0.3ms | `cmake_check_common_init_include_directories` |
|  +52.0% | +1.20ms |        <0.1% |   2.3ms → 3.5ms |       25 → 24 |           0.1ms |   0.2ms → 0.5ms | `check_function_exists`                       |
|  +14.0% | +1.00ms |         0.1% |   7.1ms → 8.1ms |         1,383 |   5.2µs → 5.9µs |           0.1ms | `unset`                                       |
|  +40.1% | +0.99ms |        <0.1% |   2.5ms → 3.5ms |            17 |   0.1ms → 0.2ms |   0.4ms → 1.0ms | `_pkg_set_path_internal`                      |
|   +9.7% | +0.95ms |         0.1% |  9.8ms → 10.7ms |             2 |   4.9ms → 5.4ms |   7.8ms → 8.3ms | `curl_add_manual_pages`                       |
|  +32.3% | +0.87ms |        <0.1% |   2.7ms → 3.5ms |            16 |           0.2ms |   1.6ms → 1.9ms | `add_custom_command`                          |
|  +38.6% | +0.84ms |        <0.1% |   2.2ms → 3.0ms |           208 | 10.5µs → 14.5µs | 26.0µs → 44.0µs | `_pkgconfig_unset`                            |

##### Other

| Change |   Delta |    % |              Time | Count |          Mean |             Max | Span              |
| -----: | ------: | ---: | ----------------: | ----: | ------------: | --------------: | ----------------- |
|  +4.2% | +4.27ms | 1.0% | 100.4ms → 104.7ms |    49 | 2.0ms → 2.1ms | 34.9ms → 31.7ms | `execute_process` |

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |    Delta |     % |            Time |     Count |            Mean |             Max | Span                                   |
| -----: | -------: | ----: | --------------: | --------: | --------------: | --------------: | -------------------------------------- |
| -91.5% |  -2.35ms | <0.1% |   2.6ms → 0.2ms |         1 |   2.6ms → 0.2ms |   2.6ms → 0.2ms | `__compiler_gnu`                       |
| -38.4% |  -1.12ms | <0.1% |   2.9ms → 1.8ms | 117 → 116 | 24.9µs → 15.5µs |   1.4ms → 0.1ms | `cmake_check_common_init_compile_args` |
| -40.8% |  -1.09ms | <0.1% |   2.7ms → 1.6ms |        16 |   0.2ms → 0.1ms |   1.6ms → 0.7ms | `add_library`                          |
|  -6.2% |  -0.89ms |  0.1% | 14.4ms → 13.5ms |         1 | 14.4ms → 13.5ms | 14.4ms → 13.5ms | `configure`                            |
| -68.5% |  -0.79ms | <0.1% |   1.2ms → 0.4ms |         1 |   1.2ms → 0.4ms |   1.2ms → 0.4ms | `cmake_determine_compiler_id`          |
| -23.9% |  -0.71ms | <0.1% |   3.0ms → 2.3ms |   34 → 35 |           0.1ms |   1.5ms → 0.5ms | `__check_symbol_exists_filter_flags`   |
|  -6.7% |  -0.45ms |  0.1% |   6.8ms → 6.3ms |         1 |   6.8ms → 6.3ms |   6.8ms → 6.3ms | `cmake_parse_implicit_link_info2`      |
| -78.2% |  -0.26ms | <0.1% |   0.3ms → 0.1ms |         3 |  0.1ms → 24.3µs |  0.3ms → 39.0µs | `check_source_compiles`                |
| -15.5% |  -0.25ms | <0.1% |   1.6ms → 1.4ms |         1 |   1.6ms → 1.4ms |   1.6ms → 1.4ms | `cmake_determine_compiler_id_check`    |
| -31.5% |  -0.21ms | <0.1% |   0.7ms → 0.5ms |        47 |  14.1µs → 9.7µs |  0.1ms → 36.0µs | `include_guard`                        |
|  -6.4% |  -0.15ms | <0.1% |   2.3ms → 2.2ms |         1 |   2.3ms → 2.2ms |   2.3ms → 2.2ms | `compiler_id_detection`                |
| -34.6% |  -0.12ms | <0.1% |   0.3ms → 0.2ms |        77 |   4.4µs → 2.8µs |  0.1ms → 17.0µs | `/usr/include`                         |
| -10.6% |  -0.07ms | <0.1% |   0.7ms → 0.6ms |         9 |           0.1ms |           0.1ms | `_pkgconfig_invoke`                    |
| -74.0% |  -0.07ms | <0.1% |  0.1ms → 25.0µs |         2 | 48.0µs → 12.5µs |  0.1ms → 15.0µs | `_threads_check_lib`                   |
| -24.4% |  -0.07ms | <0.1% |   0.3ms → 0.2ms |         1 |   0.3ms → 0.2ms |   0.3ms → 0.2ms | `cmake_check_source_runs`              |
|  -9.6% |  -0.05ms | <0.1% |   0.6ms → 0.5ms |        10 |           0.1ms |           0.1ms | `cmake_pop_check_state`                |
| -11.7% | -35.00µs | <0.1% |           0.3ms |        95 |   3.1µs → 2.8µs |  0.1ms → 42.0µs | `CURL::OpenSSL_Crypto`                 |
| -26.8% | -33.00µs | <0.1% |           0.1ms |         1 |           0.1ms |           0.1ms | `__compiler_gnu_c_standards`           |
| -25.0% | -25.00µs | <0.1% |           0.1ms |         1 |           0.1ms |           0.1ms | `cmake_minimum_required`               |
|  -1.8% | -24.00µs | <0.1% |   1.4ms → 1.3ms |        27 |  0.1ms → 49.3µs |           0.1ms | `cmake_parse_implicit_include_line`    |

##### Compilation

| Change |    Delta |     % |            Time | Count |            Mean |             Max | Span                                                                |
| -----: | -------: | ----: | --------------: | ----: | --------------: | --------------: | ------------------------------------------------------------------- |
|  -6.2% |  -0.89ms |  0.1% | 14.4ms → 13.5ms |     1 | 14.4ms → 13.5ms | 14.4ms → 13.5ms | `configure`                                                         |
| -34.6% |  -0.12ms | <0.1% |   0.3ms → 0.2ms |    77 |   4.4µs → 2.8µs |  0.1ms → 17.0µs | `/usr/include`                                                      |
| -11.7% | -35.00µs | <0.1% |           0.3ms |    95 |   3.1µs → 2.8µs |  0.1ms → 42.0µs | `CURL::OpenSSL_Crypto`                                              |
| -81.0% | -17.00µs | <0.1% |  21.0µs → 4.0µs |     2 |  10.5µs → 2.0µs |  19.0µs → 2.0µs | `/src/curl/build/tests/certs/test-localhost.nn.pub.pem`             |
| -80.0% | -16.00µs | <0.1% |  20.0µs → 4.0µs |     2 |  10.0µs → 2.0µs |  18.0µs → 2.0µs | `/src/curl/build/tests/certs/test-client-cert.pub.pem`              |
| -72.7% | -16.00µs | <0.1% |  22.0µs → 6.0µs |     2 |  11.0µs → 3.0µs |  19.0µs → 3.0µs | `/src/curl/build/tests/CMakeFiles/test-nonflaky`                    |
| -71.4% | -10.00µs | <0.1% |  14.0µs → 4.0µs |     2 |   7.0µs → 2.0µs |  12.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLOPT_SSL_FALSESTART.3`        |
| -52.9% |  -9.00µs | <0.1% |  17.0µs → 8.0µs |     2 |   8.5µs → 4.0µs |  14.0µs → 5.0µs | `CURL_STATICLIB;UNITTESTS`                                          |
| -54.5% |  -6.00µs | <0.1% |  11.0µs → 5.0µs |     2 |   5.5µs → 2.5µs |   9.0µs → 3.0µs | `/src/curl/build/tests/tunit/tunits.c`                              |
| -60.0% |  -6.00µs | <0.1% |  10.0µs → 4.0µs |     2 |   5.0µs → 2.0µs |   8.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLOPT_INTERFACE.3`             |
| -55.6% |  -5.00µs | <0.1% |   9.0µs → 4.0µs |     2 |   4.5µs → 2.0µs |   7.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLMOPT_SOCKETFUNCTION.3`       |
| -50.0% |  -5.00µs | <0.1% |  10.0µs → 5.0µs |     2 |   5.0µs → 2.5µs |   8.0µs → 3.0µs | `/src/curl/build/docs/libcurl/libcurl-symbols.3`                    |
| -20.0% |  -5.00µs | <0.1% | 25.0µs → 20.0µs |     9 |   2.8µs → 2.2µs |   5.0µs → 3.0µs | `curltool`                                                          |
| -17.2% |  -5.00µs | <0.1% | 29.0µs → 24.0µs |     2 | 14.5µs → 12.0µs | 27.0µs → 22.0µs | `/src/curl/build/docs/libcurl/opts/CURLINFO_STARTTRANSFER_TIME_T.3` |
| -44.4% |  -4.00µs | <0.1% |   9.0µs → 5.0µs |     2 |   4.5µs → 2.5µs |   7.0µs → 3.0µs | `/src/curl/build/docs/libcurl/opts/CURLINFO_SPEED_DOWNLOAD_T.3`     |
| -50.0% |  -4.00µs | <0.1% |   8.0µs → 4.0µs |     2 |   4.0µs → 2.0µs |   6.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLINFO_TLS_SESSION.3`          |
| -50.0% |  -4.00µs | <0.1% |   8.0µs → 4.0µs |     2 |   4.0µs → 2.0µs |   6.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLOPT_EXPECT_100_TIMEOUT_MS.3` |
| -50.0% |  -4.00µs | <0.1% |   8.0µs → 4.0µs |     2 |   4.0µs → 2.0µs |   6.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLOPT_PROXY_KEYPASSWD.3`       |
| -50.0% |  -4.00µs | <0.1% |   8.0µs → 4.0µs |     2 |   4.0µs → 2.0µs |   6.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLOPT_PROXY_SSL_VERIFYPEER.3`  |
| -50.0% |  -4.00µs | <0.1% |   8.0µs → 4.0µs |     2 |   4.0µs → 2.0µs |   6.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLOPT_RTSP_CLIENT_CSEQ.3`      |

##### Script

| Change |    Delta |     % |            Time |     Count |            Mean |             Max | Span                                   |
| -----: | -------: | ----: | --------------: | --------: | --------------: | --------------: | -------------------------------------- |
| -91.5% |  -2.35ms | <0.1% |   2.6ms → 0.2ms |         1 |   2.6ms → 0.2ms |   2.6ms → 0.2ms | `__compiler_gnu`                       |
| -38.4% |  -1.12ms | <0.1% |   2.9ms → 1.8ms | 117 → 116 | 24.9µs → 15.5µs |   1.4ms → 0.1ms | `cmake_check_common_init_compile_args` |
| -40.8% |  -1.09ms | <0.1% |   2.7ms → 1.6ms |        16 |   0.2ms → 0.1ms |   1.6ms → 0.7ms | `add_library`                          |
| -68.5% |  -0.79ms | <0.1% |   1.2ms → 0.4ms |         1 |   1.2ms → 0.4ms |   1.2ms → 0.4ms | `cmake_determine_compiler_id`          |
| -23.9% |  -0.71ms | <0.1% |   3.0ms → 2.3ms |   34 → 35 |           0.1ms |   1.5ms → 0.5ms | `__check_symbol_exists_filter_flags`   |
|  -6.7% |  -0.45ms |  0.1% |   6.8ms → 6.3ms |         1 |   6.8ms → 6.3ms |   6.8ms → 6.3ms | `cmake_parse_implicit_link_info2`      |
| -78.2% |  -0.26ms | <0.1% |   0.3ms → 0.1ms |         3 |  0.1ms → 24.3µs |  0.3ms → 39.0µs | `check_source_compiles`                |
| -15.5% |  -0.25ms | <0.1% |   1.6ms → 1.4ms |         1 |   1.6ms → 1.4ms |   1.6ms → 1.4ms | `cmake_determine_compiler_id_check`    |
| -31.5% |  -0.21ms | <0.1% |   0.7ms → 0.5ms |        47 |  14.1µs → 9.7µs |  0.1ms → 36.0µs | `include_guard`                        |
|  -6.4% |  -0.15ms | <0.1% |   2.3ms → 2.2ms |         1 |   2.3ms → 2.2ms |   2.3ms → 2.2ms | `compiler_id_detection`                |
| -10.6% |  -0.07ms | <0.1% |   0.7ms → 0.6ms |         9 |           0.1ms |           0.1ms | `_pkgconfig_invoke`                    |
| -74.0% |  -0.07ms | <0.1% |  0.1ms → 25.0µs |         2 | 48.0µs → 12.5µs |  0.1ms → 15.0µs | `_threads_check_lib`                   |
| -24.4% |  -0.07ms | <0.1% |   0.3ms → 0.2ms |         1 |   0.3ms → 0.2ms |   0.3ms → 0.2ms | `cmake_check_source_runs`              |
|  -9.6% |  -0.05ms | <0.1% |   0.6ms → 0.5ms |        10 |           0.1ms |           0.1ms | `cmake_pop_check_state`                |
| -26.8% | -33.00µs | <0.1% |           0.1ms |         1 |           0.1ms |           0.1ms | `__compiler_gnu_c_standards`           |
| -25.0% | -25.00µs | <0.1% |           0.1ms |         1 |           0.1ms |           0.1ms | `cmake_minimum_required`               |
|  -1.8% | -24.00µs | <0.1% |   1.4ms → 1.3ms |        27 |  0.1ms → 49.3µs |           0.1ms | `cmake_parse_implicit_include_line`    |
| -16.2% | -22.00µs | <0.1% |           0.1ms |         2 |           0.1ms |           0.1ms | `curl_openssl_check_exists`            |
| -28.6% | -14.00µs | <0.1% | 49.0µs → 35.0µs |         1 | 49.0µs → 35.0µs | 49.0µs → 35.0µs | `check_c_source_runs`                  |
| -30.4% | -14.00µs | <0.1% | 46.0µs → 32.0µs |         2 | 23.0µs → 16.0µs | 30.0µs → 16.0µs | `curl_add_header_include`              |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `try_compile`

| Change |     Delta |             % |              Time |   Count |            Mean |              Max | Parent                         |
| -----: | --------: | ------------: | ----------------: | ------: | --------------: | ---------------: | ------------------------------ |
| +26.7% | +307.25ms | 13.2% → 16.3% |     1.15s → 1.46s |      23 | 50.0ms → 63.3ms | 84.5ms → 132.5ms | `curl_internal_test`           |
|  -4.7% |  -67.65ms | 16.5% → 15.3% |     1.43s → 1.37s | 26 → 24 | 55.1ms → 56.9ms |  93.9ms → 96.4ms | `check_include_file`           |
|  -2.1% |  -48.42ms | 26.6% → 25.3% |     2.31s → 2.26s | 34 → 35 | 67.9ms → 64.6ms | 131.3ms → 97.5ms | `__check_symbol_exists_impl`   |
| +62.9% |  +34.31ms |   0.6% → 1.0% |   54.5ms → 88.8ms |       1 | 54.5ms → 88.8ms |  54.5ms → 88.8ms | `cmake_determine_compiler_abi` |
|  +4.6% |  +34.20ms |   8.5% → 8.6% | 736.1ms → 770.4ms | 12 → 13 | 61.3ms → 59.3ms | 101.9ms → 81.4ms | `check_include_files`          |

##### `try_run`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent                    |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ------------------------- |
| +83.7% | +40.14ms | 100.0% | 47.9ms → 88.1ms |     1 | 47.9ms → 88.1ms | 47.9ms → 88.1ms | `cmake_check_source_runs` |

##### `if`

| Change |   Delta |           % |          Time |     Count |           Mean |            Max | Parent                                        |
| -----: | ------: | ----------: | ------------: | --------: | -------------: | -------------: | --------------------------------------------- |
| +34.1% | +0.95ms | 5.6% → 6.5% | 2.8ms → 3.7ms | 623 → 625 |  4.5µs → 6.0µs | 19.0µs → 0.1ms | `add_subdirectory`                            |
| +16.1% | +0.85ms |       10.7% | 5.3ms → 6.2ms |     1,058 |  5.0µs → 5.8µs |  0.1ms → 0.5ms | `curl_add_manual_pages`                       |
| +69.3% | +0.70ms | 2.0% → 3.0% | 1.0ms → 1.7ms | 125 → 120 | 8.1µs → 14.2µs | 27.0µs → 0.2ms | `check_function_exists`                       |
| +30.4% | +0.58ms | 3.9% → 4.4% | 1.9ms → 2.5ms | 318 → 322 |  6.0µs → 7.8µs |  0.1ms → 0.2ms | `configure`                                   |
| +75.3% | +0.48ms | 1.3% → 2.0% | 0.6ms → 1.1ms | 119 → 118 |  5.4µs → 9.6µs | 35.0µs → 0.3ms | `cmake_check_common_init_include_directories` |

##### `include`

| Change |   Delta |             % |            Time | Count |           Mean |           Max | Parent             |
| -----: | ------: | ------------: | --------------: | ----: | -------------: | ------------: | ------------------ |
| +40.3% | +4.21ms | 20.3% → 25.0% | 10.5ms → 14.7ms |    67 |          0.2ms | 1.1ms → 2.3ms | `include`          |
| +10.7% | +1.91ms | 34.6% → 33.6% | 17.8ms → 19.7ms |    23 |  0.8ms → 0.9ms | 1.3ms → 1.6ms | `find_package`     |
| +56.1% | +0.89ms |   3.1% → 4.2% |   1.6ms → 2.5ms |    45 | 35.2µs → 0.1ms |         0.1ms | `_readfile`        |
| -25.5% | -0.56ms |   4.2% → 2.8% |   2.2ms → 1.6ms |    13 |  0.2ms → 0.1ms | 1.0ms → 0.3ms | `add_subdirectory` |
|  +8.3% | +0.38ms |   8.8% → 8.4% |   4.6ms → 4.9ms |    24 |          0.2ms | 1.3ms → 1.2ms | `project`          |

##### `file`

|  Change |   Delta |             % |            Time | Count |           Mean |           Max | Parent                        |
| ------: | ------: | ------------: | --------------: | ----: | -------------: | ------------: | ----------------------------- |
|  +34.0% | +2.63ms | 30.1% → 32.3% |  7.7ms → 10.4ms |    35 |  0.2ms → 0.3ms | 2.6ms → 3.5ms | `__check_type_size_impl`      |
| +229.1% | +2.22ms |   3.8% → 9.9% |   1.0ms → 3.2ms |    26 | 37.3µs → 0.1ms | 0.1ms → 0.7ms | `curl_transform_makefile_inc` |
| +166.6% | +0.69ms |   1.6% → 3.5% |   0.4ms → 1.1ms |     7 |  0.1ms → 0.2ms | 0.2ms → 0.5ms | `configure`                   |
|  +33.3% | +0.42ms |   4.9% → 5.2% |   1.3ms → 1.7ms |     3 |  0.4ms → 0.6ms | 1.1ms → 1.5ms | `find_package`                |
|   +1.8% | +0.23ms | 49.3% → 40.2% | 12.7ms → 12.9ms |   133 |          0.1ms | 2.5ms → 0.4ms | `add_subdirectory`            |

##### `set`

| Change |   Delta |           % |          Time |     Count |          Mean |             Max | Parent                                        |
| -----: | ------: | ----------: | ------------: | --------: | ------------: | --------------: | --------------------------------------------- |
| +41.0% | +0.92ms | 7.3% → 8.7% | 2.2ms → 3.2ms |       377 | 6.0µs → 8.4µs |   0.1ms → 0.6ms | `include`                                     |
| +19.5% | +0.50ms |        8.4% | 2.6ms → 3.1ms |       569 | 4.5µs → 5.4µs | 44.0µs → 41.0µs | `add_subdirectory`                            |
| +95.4% | +0.48ms | 1.6% → 2.7% | 0.5ms → 1.0ms |       116 | 4.4µs → 8.5µs |  10.0µs → 0.4ms | `cpack_encode_variables`                      |
| +86.1% | +0.45ms | 1.7% → 2.6% | 0.5ms → 1.0ms | 117 → 116 | 4.4µs → 8.3µs |  24.0µs → 0.3ms | `cmake_check_common_init_include_directories` |
| +80.9% | +0.41ms | 1.7% → 2.5% | 0.5ms → 0.9ms | 118 → 117 | 4.3µs → 7.9µs |  19.0µs → 0.2ms | `cmake_check_common_init_link_options`        |

##### `find_library`

|  Change |   Delta |             % |           Time | Count |          Mean |           Max | Parent           |
| ------: | ------: | ------------: | -------------: | ----: | ------------: | ------------: | ---------------- |
|  +60.7% | +4.22ms | 87.9% → 83.6% | 7.0ms → 11.2ms |    11 | 0.6ms → 1.0ms | 2.2ms → 4.1ms | `find_package`   |
| +128.1% | +1.23ms | 12.1% → 16.4% |  1.0ms → 2.2ms |     8 | 0.1ms → 0.3ms | 0.6ms → 1.4ms | `_pkg_find_libs` |

##### `install`

|  Change |   Delta |             % |          Time | Count |           Mean |           Max | Parent             |
| ------: | ------: | ------------: | ------------: | ----: | -------------: | ------------: | ------------------ |
| +178.9% | +4.65ms | 91.3% → 93.7% | 2.6ms → 7.3ms |     7 |  0.4ms → 1.0ms | 2.0ms → 5.3ms | `add_subdirectory` |
|  +97.2% | +0.24ms |   8.7% → 6.3% | 0.2ms → 0.5ms |     6 | 41.2µs → 0.1ms | 0.1ms → 0.2ms | `configure`        |

##### `add_subdirectory`

| Change |   Delta |             % |            Time | Count |          Mean |           Max | Parent             |
| -----: | ------: | ------------: | --------------: | ----: | ------------: | ------------: | ------------------ |
| +38.2% | +4.37ms | 61.5% → 67.7% | 11.4ms → 15.8ms |     6 | 1.9ms → 2.6ms | 8.2ms → 9.4ms | `configure`        |
|  +5.4% | +0.38ms | 38.5% → 32.3% |   7.1ms → 7.5ms |    10 | 0.7ms → 0.8ms | 2.6ms → 2.0ms | `add_subdirectory` |

##### `execute_process`

|  Change |   Delta |             % |            Time | Count |          Mean |           Max | Parent                          |
| ------: | ------: | ------------: | --------------: | ----: | ------------: | ------------: | ------------------------------- |
|  -46.2% | -5.99ms |  12.9% → 6.7% |  13.0ms → 7.0ms |     9 | 1.4ms → 0.8ms | 4.1ms → 1.1ms | `_pkgconfig_invoke`             |
|  +62.2% | +5.93ms |  9.5% → 14.8% |  9.5ms → 15.5ms |    10 | 1.0ms → 1.5ms | 1.3ms → 3.1ms | `_pkg_check_modules_internal`   |
|  +33.0% | +5.19ms | 15.6% → 20.0% | 15.7ms → 20.9ms |     9 | 1.7ms → 2.3ms | 5.6ms → 9.3ms | `find_package`                  |
| +411.5% | +4.91ms |   1.2% → 5.8% |   1.2ms → 6.1ms |     1 | 1.2ms → 6.1ms | 1.2ms → 6.1ms | `cmake_determine_linker_id`     |
|  -29.5% | -4.71ms | 15.9% → 10.8% | 16.0ms → 11.3ms |    12 | 1.3ms → 0.9ms | 4.0ms → 1.6ms | `_pkgconfig_get_combined_flags` |

##### `check_include_file`

|  Change |   Delta |             % |          Time |   Count |            Mean |           Max | Parent            |
| ------: | ------: | ------------: | ------------: | ------: | --------------: | ------------: | ----------------- |
| +118.8% | +3.51ms | 71.8% → 78.5% | 3.0ms → 6.5ms | 24 → 22 |   0.1ms → 0.3ms | 0.5ms → 3.5ms | `configure`       |
|  +52.5% | +0.61ms | 28.2% → 21.5% | 1.2ms → 1.8ms |      36 | 32.3µs → 49.2µs | 0.1ms → 0.2ms | `check_type_size` |

##### `cmake_path`

|  Change |    Delta |             % |           Time | Count |            Mean |             Max | Parent                             |
| ------: | -------: | ------------: | -------------: | ----: | --------------: | --------------: | ---------------------------------- |
| +426.3% |  +2.93ms | 84.2% → 95.6% |  0.7ms → 3.6ms |   134 |  5.1µs → 27.0µs |  13.0µs → 2.6ms | `add_subdirectory`                 |
| +121.7% | +28.00µs |   2.8% → 1.3% | 23.0µs → 0.1ms |     2 | 11.5µs → 25.5µs | 13.0µs → 46.0µs | `__gnuinstalldirs_default_in_root` |
|  +10.4% | +11.00µs |  13.0% → 3.1% |          0.1ms |    20 |   5.3µs → 5.9µs | 11.0µs → 12.0µs | `configure`                        |

##### `find_package`

| Change |   Delta |             % |            Time | Count |          Mean |           Max | Parent                   |
| -----: | ------: | ------------: | --------------: | ----: | ------------: | ------------: | ------------------------ |
|  +8.4% | +1.70ms | 81.8% → 79.8% | 20.1ms → 21.8ms |     8 | 2.5ms → 2.7ms | 3.5ms → 3.6ms | `find_package`           |
| +28.7% | +0.93ms | 13.1% → 15.2% |   3.2ms → 4.2ms |     8 | 0.4ms → 0.5ms |         1.1ms | `configure`              |
| +10.0% | +0.12ms |          5.0% |   1.2ms → 1.4ms |     3 | 0.4ms → 0.5ms | 0.5ms → 0.7ms | `curl_dependency_option` |

##### `message`

|  Change |   Delta |             % |          Time |   Count |            Mean |            Max | Parent                   |
| ------: | ------: | ------------: | ------------: | ------: | --------------: | -------------: | ------------------------ |
| +123.5% | +0.62ms |  7.6% → 12.2% | 0.5ms → 1.1ms | 24 → 26 | 20.8µs → 42.8µs |  0.1ms → 0.5ms | `check_include_files`    |
|  +71.3% | +0.56ms | 12.0% → 14.7% | 0.8ms → 1.3ms | 52 → 48 | 15.1µs → 28.0µs | 35.0µs → 0.4ms | `check_include_file`     |
|  +46.6% | +0.36ms | 11.9% → 12.5% | 0.8ms → 1.1ms |      46 | 17.0µs → 24.9µs |  0.1ms → 0.2ms | `curl_internal_test`     |
|  +41.1% | +0.33ms | 12.4% → 12.5% | 0.8ms → 1.1ms | 50 → 48 | 16.3µs → 23.9µs |          0.1ms | `check_function_exists`  |
| +130.9% | +0.22ms |   2.5% → 4.2% | 0.2ms → 0.4ms |       5 |  33.0µs → 0.1ms |  0.1ms → 0.3ms | `_fphsa_failure_message` |

##### `configure_file`

|  Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                          |
| ------: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ------------------------------- |
| +481.4% | +0.91ms |  8.6% → 23.4% | 0.2ms → 1.1ms |     2 | 0.1ms → 0.5ms | 0.1ms → 0.9ms | `include`                       |
| +112.8% | +0.87ms | 35.4% → 35.2% | 0.8ms → 1.6ms |     4 | 0.2ms → 0.4ms | 0.4ms → 0.7ms | `add_subdirectory`              |
|  +68.1% | +0.28ms | 19.0% → 14.9% | 0.4ms → 0.7ms |     3 | 0.1ms → 0.2ms | 0.2ms → 0.4ms | `configure`                     |
| +116.6% | +0.20ms |   8.0% → 8.1% | 0.2ms → 0.4ms |     1 | 0.2ms → 0.4ms | 0.2ms → 0.4ms | `configure_package_config_file` |
|  +31.1% | +0.16ms | 24.2% → 14.8% | 0.5ms → 0.7ms |     4 | 0.1ms → 0.2ms |         0.2ms | `project`                       |

##### `find_program`

|  Change |   Delta |             % |          Time | Count |            Mean |           Max | Parent                 |
| ------: | ------: | ------------: | ------------: | ----: | --------------: | ------------: | ---------------------- |
| +155.5% | +1.92ms | 51.6% → 68.7% | 1.2ms → 3.2ms |    10 |   0.1ms → 0.3ms | 0.2ms → 1.0ms | `add_subdirectory`     |
|  +20.9% | +0.12ms | 24.7% → 15.6% | 0.6ms → 0.7ms |    13 |  45.6µs → 0.1ms |         0.1ms | `include`              |
|  +22.8% | +0.07ms |  13.6% → 8.7% | 0.3ms → 0.4ms |     9 | 36.1µs → 44.3µs |         0.1ms | `find_package`         |
|  +38.4% | +0.07ms |   7.7% → 5.6% | 0.2ms → 0.3ms |     2 |           0.1ms | 0.1ms → 0.2ms | `project`              |
|  +12.1% | +7.00µs |   2.4% → 1.4% |         0.1ms |     1 |           0.1ms |         0.1ms | `_cmake_find_compiler` |

##### `curl_transform_makefile_inc`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent             |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------ |
| +327.2% | +2.14ms | 100.0% | 0.7ms → 2.8ms |    13 | 0.1ms → 0.2ms | 0.1ms → 1.1ms | `add_subdirectory` |

##### `string`

|  Change |   Delta |             % |          Time |     Count |            Mean |            Max | Parent                                  |
| ------: | ------: | ------------: | ------------: | --------: | --------------: | -------------: | --------------------------------------- |
|  -68.5% | -3.69ms |  21.2% → 6.2% | 5.4ms → 1.7ms |       140 | 38.4µs → 12.1µs |  4.4ms → 0.5ms | `add_subdirectory`                      |
|  +79.4% | +3.32ms | 16.5% → 27.5% | 4.2ms → 7.5ms |        91 |  45.9µs → 0.1ms |  0.3ms → 1.1ms | `curl_transform_makefile_inc`           |
| +178.0% | +0.57ms |   1.3% → 3.3% | 0.3ms → 0.9ms |        42 |  7.7µs → 21.3µs | 44.0µs → 0.6ms | `configure`                             |
|  +38.0% | +0.48ms |   5.0% → 6.4% | 1.3ms → 1.8ms | 118 → 117 | 10.8µs → 15.0µs | 26.0µs → 0.2ms | `cmake_check_common_init_compile_flags` |
|  +18.5% | +0.31ms |   6.6% → 7.3% | 1.7ms → 2.0ms | 300 → 317 |   5.6µs → 6.3µs |          0.1ms | `__check_symbol_exists_impl`            |

##### `__check_type_size_impl`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent            |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------------- |
| +56.4% | +1.89ms | 100.0% | 3.3ms → 5.2ms |    12 | 0.3ms → 0.4ms | 1.2ms → 2.6ms | `check_type_size` |

##### `libcurl_shared`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +46.5% | +1.16ms | 100.0% | 2.5ms → 3.7ms |   960 | 2.6µs → 3.8µs | 0.1ms → 0.5ms | `generate` |

##### `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|  Change |   Delta |      % |          Time | Count |           Mean |           Max | Parent     |
| ------: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ---------- |
| +194.5% | +0.98ms | 100.0% | 0.5ms → 1.5ms |   132 | 3.8µs → 11.3µs | 0.1ms → 0.5ms | `generate` |

##### `OpenSSL::Crypto`

|  Change |    Delta |             % |           Time | Count |          Mean |            Max | Parent        |
| ------: | -------: | ------------: | -------------: | ----: | ------------: | -------------: | ------------- |
| +231.2% |  +0.60ms | 79.5% → 94.8% |  0.3ms → 0.9ms |    99 | 2.6µs → 8.7µs | 15.0µs → 0.6ms | `generate`    |
|  -29.9% | -20.00µs |  20.5% → 5.2% | 0.1ms → 47.0µs |    20 | 3.4µs → 2.4µs |  9.0µs → 3.0µs | `try_compile` |

##### `Threads::Threads`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +19.7% | +0.53ms | 100.0% | 2.7ms → 3.2ms | 1,028 | 2.6µs → 3.1µs | 0.2ms → 0.4ms | `generate` |

##### `/src/curl/build/CMakeFiles/curl-ca-firefox`

|   Change |   Delta |      % |           Time | Count |          Mean |            Max | Parent     |
| -------: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ---------- |
| +2388.2% | +0.41ms | 100.0% | 17.0µs → 0.4ms |     2 | 8.5µs → 0.2ms | 13.0µs → 0.4ms | `generate` |

##### `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | ---------- |
| +44.6% | +0.39ms | 100.0% | 0.9ms → 1.3ms |   132 | 6.6µs → 9.5µs | 28.0µs → 0.1ms | `generate` |

##### `BOOL`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +53.6% | +0.38ms | 100.0% | 0.7ms → 1.1ms |   132 | 5.3µs → 8.2µs | 0.2ms → 0.4ms | `$<BOOL:>` |

##### `$<BOOL:>`

| Change |   Delta |      % |          Time | Count |          Mean |             Max | Parent                            |
| -----: | ------: | -----: | ------------: | ----: | ------------: | --------------: | --------------------------------- |
| +32.3% | +0.27ms | 100.0% | 0.8ms → 1.1ms |   132 | 6.4µs → 8.4µs | 23.0µs → 42.0µs | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>` |

##### `(unnamed)`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +12.1% | +0.26ms | 100.0% | 2.1ms → 2.4ms |   711 | 3.0µs → 3.4µs | 0.2ms → 0.3ms | `generate` |

##### `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | ---------- |
| +37.6% | +0.25ms | 100.0% | 0.7ms → 0.9ms |   136 | 4.9µs → 6.7µs | 35.0µs → 0.1ms | `generate` |

##### `$<INSTALL_INTERFACE:include>`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | ---------- |
| +35.8% | +0.16ms | 100.0% | 0.4ms → 0.6ms |   136 | 3.3µs → 4.5µs | 34.0µs → 0.1ms | `generate` |

##### `BUILD_INTERFACE`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Parent                                 |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | -------------------------------------- |
| +30.5% | +0.16ms | 100.0% | 0.5ms → 0.7ms |   136 | 3.8µs → 4.9µs | 32.0µs → 0.2ms | `$<BUILD_INTERFACE:/src/curl/include>` |

##### `TRUE`

| Change |   Delta |      % |          Time |     Count |          Mean |            Max | Parent     |
| -----: | ------: | -----: | ------------: | --------: | ------------: | -------------: | ---------- |
| +13.3% | +0.13ms | 100.0% | 1.0ms → 1.2ms | 469 → 471 | 2.2µs → 2.4µs | 17.0µs → 0.1ms | `generate` |

##### `$<BUILD_INTERFACE:/src/curl/include>`

| Change |   Delta |      % |          Time | Count |          Mean |             Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | --------------: | ---------- |
| +16.8% | +0.13ms | 100.0% | 0.8ms → 0.9ms |   136 | 5.6µs → 6.6µs | 29.0µs → 49.0µs | `generate` |

##### `CURL::nghttp2`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +32.2% | +0.08ms | 100.0% | 0.2ms → 0.3ms |    95 | 2.5µs → 3.4µs | 9.0µs → 0.1ms | `generate` |

##### `/src/curl/build/tests/CMakeFiles/test-am`

|   Change |   Delta |      % |          Time | Count |           Mean |           Max | Parent     |
| -------: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ---------- |
| +1040.0% | +0.05ms | 100.0% | 5.0µs → 0.1ms |     2 | 2.5µs → 28.5µs | 3.0µs → 0.1ms | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLMOPT_NETWORK_CHANGED.3`

|   Change |    Delta |      % |          Time | Count |           Mean |            Max | Parent     |
| -------: | -------: | -----: | ------------: | ----: | -------------: | -------------: | ---------- |
| +1150.0% | +46.00µs | 100.0% | 4.0µs → 0.1ms |     2 | 2.0µs → 25.0µs | 2.0µs → 48.0µs | `generate` |

##### `add_executable`

| Change |   Delta |      % |          Time | Count |           Mean |           Max | Parent             |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ------------------ |
| +20.1% | +1.37ms | 100.0% | 6.8ms → 8.1ms |   139 | 48.8µs → 0.1ms | 0.2ms → 0.3ms | `add_subdirectory` |

##### `cmake_check_common_init_include_directories`

| Change |   Delta |      % |          Time |     Count |            Mean |           Max | Parent                                 |
| -----: | ------: | -----: | ------------: | --------: | --------------: | ------------: | -------------------------------------- |
| +48.3% | +1.27ms | 100.0% | 2.6ms → 3.9ms | 117 → 116 | 22.6µs → 33.7µs | 0.1ms → 0.3ms | `cmake_check_common_init_compile_args` |

##### `check_function_exists`

| Change |   Delta |             % |          Time |   Count |  Mean |           Max | Parent                      |
| -----: | ------: | ------------: | ------------: | ------: | ----: | ------------: | --------------------------- |
| +53.5% | +1.19ms | 96.6% → 97.6% | 2.2ms → 3.4ms | 24 → 23 | 0.1ms | 0.2ms → 0.5ms | `configure`                 |
|  +7.7% | +6.00µs |   3.4% → 2.4% |         0.1ms |       1 | 0.1ms |         0.1ms | `curl_openssl_check_exists` |

##### `unset`

| Change |   Delta |             % |          Time |     Count |            Mean |             Max | Parent                              |
| -----: | ------: | ------------: | ------------: | --------: | --------------: | --------------: | ----------------------------------- |
| +38.5% | +0.33ms | 12.2% → 14.8% | 0.9ms → 1.2ms |       208 |   4.2µs → 5.8µs | 33.0µs → 45.0µs | `_pkgconfig_unset`                  |
|  +7.0% | +0.20ms | 39.9% → 37.5% | 2.8ms → 3.0ms | 490 → 485 |   5.8µs → 6.3µs |           0.1ms | `cmake_check_common_cleanup`        |
| +33.5% | +0.12ms |   5.2% → 6.1% | 0.4ms → 0.5ms |   68 → 70 |   5.4µs → 7.1µs |  44.0µs → 0.1ms | `__check_symbol_exists_impl`        |
| +32.1% | +0.11ms |   4.9% → 5.7% | 0.3ms → 0.5ms |   25 → 24 | 14.0µs → 19.2µs | 24.0µs → 38.0µs | `check_function_exists`             |
| -30.3% | -0.09ms |   4.0% → 2.5% | 0.3ms → 0.2ms |        54 |   5.3µs → 3.7µs |   0.1ms → 5.0µs | `cmake_parse_implicit_include_line` |

##### `_pkg_set_path_internal`

| Change |   Delta |     % |          Time | Count |          Mean |           Max | Parent                        |
| -----: | ------: | ----: | ------------: | ----: | ------------: | ------------: | ----------------------------- |
| +40.3% | +0.60ms | 59.9% | 1.5ms → 2.1ms |     9 |         0.2ms | 0.4ms → 1.0ms | `pkg_get_variable`            |
| +39.7% | +0.40ms | 40.1% | 1.0ms → 1.4ms |     8 | 0.1ms → 0.2ms | 0.1ms → 0.3ms | `_pkg_check_modules_internal` |

##### `curl_add_manual_pages`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent             |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ------------------ |
|  +9.7% | +0.95ms | 100.0% | 9.8ms → 10.7ms |     2 | 4.9ms → 5.4ms | 7.8ms → 8.3ms | `add_subdirectory` |

##### `add_custom_command`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Parent                  |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ----------------------- |
| +22.7% | +0.44ms | 71.5% → 66.3% | 1.9ms → 2.4ms |     2 | 1.0ms → 1.2ms | 1.6ms → 1.9ms | `curl_add_manual_pages` |
| +56.3% | +0.43ms | 28.5% → 33.7% | 0.8ms → 1.2ms |    14 |         0.1ms | 0.2ms → 0.3ms | `add_subdirectory`      |

##### `_pkgconfig_unset`

| Change |   Delta |      % |          Time | Count |            Mean |             Max | Parent                        |
| -----: | ------: | -----: | ------------: | ----: | --------------: | --------------: | ----------------------------- |
| +38.6% | +0.84ms | 100.0% | 2.2ms → 3.0ms |   208 | 10.5µs → 14.5µs | 26.0µs → 44.0µs | `_pkg_check_modules_internal` |

##### `__compiler_gnu`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent    |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------- |
| -91.5% | -2.35ms | 100.0% | 2.6ms → 0.2ms |     1 | 2.6ms → 0.2ms | 2.6ms → 0.2ms | `include` |

##### `cmake_check_common_init_compile_args`

| Change |    Delta |             % |          Time |   Count |            Mean |             Max | Parent                         |
| -----: | -------: | ------------: | ------------: | ------: | --------------: | --------------: | ------------------------------ |
| -48.1% |  -1.17ms | 83.4% → 70.3% | 2.4ms → 1.3ms |      79 | 30.7µs → 16.0µs |   1.4ms → 0.1ms | `cmake_check_common_init_args` |
| +19.0% | +29.00µs |  5.3% → 10.2% |         0.2ms | 12 → 13 | 12.8µs → 14.0µs | 24.0µs → 27.0µs | `check_include_files`          |
|  +5.4% | +18.00µs | 11.4% → 19.5% | 0.3ms → 0.4ms | 26 → 24 | 12.8µs → 14.6µs | 26.0µs → 38.0µs | `check_include_file`           |

##### `add_library`

| Change |    Delta |             % |          Time | Count |            Mean |             Max | Parent             |
| -----: | -------: | ------------: | ------------: | ----: | --------------: | --------------: | ------------------ |
| -45.5% |  -1.11ms | 91.4% → 84.1% | 2.4ms → 1.3ms |     7 |   0.3ms → 0.2ms |   1.6ms → 0.7ms | `add_subdirectory` |
|  +7.1% | +12.00µs |  6.3% → 11.4% |         0.2ms |     7 | 24.1µs → 25.9µs | 31.0µs → 36.0µs | `find_package`     |
| +16.4% | +10.00µs |   2.3% → 4.5% |         0.1ms |     2 | 30.5µs → 35.5µs |           0.1ms | `configure`        |

##### `cmake_determine_compiler_id`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent    |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------- |
| -68.5% | -0.79ms | 100.0% | 1.2ms → 0.4ms |     1 | 1.2ms → 0.4ms | 1.2ms → 0.4ms | `project` |

##### `__check_symbol_exists_filter_flags`

| Change |   Delta |      % |          Time |   Count |  Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | ------: | ----: | ------------: | --------------------- |
| -23.9% | -0.71ms | 100.0% | 3.0ms → 2.3ms | 34 → 35 | 0.1ms | 1.5ms → 0.5ms | `check_symbol_exists` |

##### `cmake_parse_implicit_link_info2`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------------------ |
|  -6.7% | -0.45ms | 100.0% | 6.8ms → 6.3ms |     1 | 6.8ms → 6.3ms | 6.8ms → 6.3ms | `cmake_determine_compiler_abi` |

##### `check_source_compiles`

| Change |   Delta |      % |          Time | Count |           Mean |            Max | Parent                    |
| -----: | ------: | -----: | ------------: | ----: | -------------: | -------------: | ------------------------- |
| -78.2% | -0.26ms | 100.0% | 0.3ms → 0.1ms |     3 | 0.1ms → 24.3µs | 0.3ms → 39.0µs | `check_struct_has_member` |

##### `cmake_determine_compiler_id_check`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------------------ |
| -15.5% | -0.25ms | 100.0% | 1.6ms → 1.4ms |     1 | 1.6ms → 1.4ms | 1.6ms → 1.4ms | `__determine_compiler_id_test` |

##### `include_guard`

| Change |   Delta |      % |          Time | Count |           Mean |            Max | Parent    |
| -----: | ------: | -----: | ------------: | ----: | -------------: | -------------: | --------- |
| -31.5% | -0.21ms | 100.0% | 0.7ms → 0.5ms |    47 | 14.1µs → 9.7µs | 0.1ms → 36.0µs | `include` |

##### `compiler_id_detection`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                              |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------------------------------- |
|  -6.4% | -0.15ms | 100.0% | 2.3ms → 2.2ms |     1 | 2.3ms → 2.2ms | 2.3ms → 2.2ms | `cmake_determine_compiler_id_write` |

##### `/usr/include`

| Change |    Delta |             % |  Time | Count |           Mean |            Max | Parent        |
| -----: | -------: | ------------: | ----: | ----: | -------------: | -------------: | ------------- |
| -61.0% |  -0.08ms | 40.6% → 24.2% | 0.1ms |    12 | 11.3µs → 4.4µs | 0.1ms → 17.0µs | `try_compile` |
| -16.6% | -33.00µs | 59.4% → 75.8% | 0.2ms |    65 |  3.1µs → 2.6µs | 43.0µs → 7.0µs | `generate`    |

##### `_pkgconfig_invoke`

| Change |   Delta |      % |          Time | Count |  Mean |   Max | Parent             |
| -----: | ------: | -----: | ------------: | ----: | ----: | ----: | ------------------ |
| -10.6% | -0.07ms | 100.0% | 0.7ms → 0.6ms |     9 | 0.1ms | 0.1ms | `pkg_get_variable` |

##### `_threads_check_lib`

| Change |   Delta |      % |           Time | Count |            Mean |            Max | Parent         |
| -----: | ------: | -----: | -------------: | ----: | --------------: | -------------: | -------------- |
| -74.0% | -0.07ms | 100.0% | 0.1ms → 25.0µs |     2 | 48.0µs → 12.5µs | 0.1ms → 15.0µs | `find_package` |

##### `cmake_check_source_runs`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------------------- |
| -24.4% | -0.07ms | 100.0% | 0.3ms → 0.2ms |     1 | 0.3ms → 0.2ms | 0.3ms → 0.2ms | `check_c_source_runs` |

##### `cmake_pop_check_state`

| Change |    Delta |             % |           Time | Count |            Mean |             Max | Parent                      |
| -----: | -------: | ------------: | -------------: | ----: | --------------: | --------------: | --------------------------- |
| -20.9% |  -0.09ms | 78.6% → 68.8% |  0.4ms → 0.3ms |     7 |  0.1ms → 49.9µs |           0.1ms | `configure`                 |
| +77.3% | +34.00µs |  7.8% → 15.4% | 44.0µs → 0.1ms |     1 |  44.0µs → 0.1ms |  44.0µs → 0.1ms | `include`                   |
|  +5.3% |  +4.00µs | 13.5% → 15.8% |          0.1ms |     2 | 38.0µs → 40.0µs | 38.0µs → 41.0µs | `curl_openssl_check_exists` |

##### `CURL::OpenSSL_Crypto`

| Change |    Delta |      % |  Time | Count |          Mean |            Max | Parent     |
| -----: | -------: | -----: | ----: | ----: | ------------: | -------------: | ---------- |
| -11.7% | -35.00µs | 100.0% | 0.3ms |    95 | 3.1µs → 2.8µs | 0.1ms → 42.0µs | `generate` |

##### `__compiler_gnu_c_standards`

| Change |    Delta |      % |  Time | Count |  Mean |   Max | Parent    |
| -----: | -------: | -----: | ----: | ----: | ----: | ----: | --------- |
| -26.8% | -33.00µs | 100.0% | 0.1ms |     1 | 0.1ms | 0.1ms | `include` |

##### `cmake_minimum_required`

| Change |    Delta |      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | -------: | -----: | ----: | ----: | ----: | ----: | ----------- |
| -25.0% | -25.00µs | 100.0% | 0.1ms |     1 | 0.1ms | 0.1ms | `configure` |

##### `cmake_parse_implicit_include_line`

| Change |    Delta |      % |          Time | Count |           Mean |   Max | Parent                              |
| -----: | -------: | -----: | ------------: | ----: | -------------: | ----: | ----------------------------------- |
|  -1.8% | -24.00µs | 100.0% | 1.4ms → 1.3ms |    27 | 0.1ms → 49.3µs | 0.1ms | `cmake_parse_implicit_include_info` |

##### `/src/curl/build/tests/certs/test-localhost.nn.pub.pem`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent     |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ---------- |
| -81.0% | -17.00µs | 100.0% | 21.0µs → 4.0µs |     2 | 10.5µs → 2.0µs | 19.0µs → 2.0µs | `generate` |

##### `/src/curl/build/tests/certs/test-client-cert.pub.pem`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent     |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ---------- |
| -80.0% | -16.00µs | 100.0% | 20.0µs → 4.0µs |     2 | 10.0µs → 2.0µs | 18.0µs → 2.0µs | `generate` |

##### `/src/curl/build/tests/CMakeFiles/test-nonflaky`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent     |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ---------- |
| -72.7% | -16.00µs | 100.0% | 22.0µs → 6.0µs |     2 | 11.0µs → 3.0µs | 19.0µs → 3.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_SSL_FALSESTART.3`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Parent     |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ---------- |
| -71.4% | -10.00µs | 100.0% | 14.0µs → 4.0µs |     2 | 7.0µs → 2.0µs | 12.0µs → 2.0µs | `generate` |

##### `CURL_STATICLIB;UNITTESTS`

| Change |   Delta |      % |           Time | Count |          Mean |            Max | Parent     |
| -----: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ---------- |
| -52.9% | -9.00µs | 100.0% | 17.0µs → 8.0µs |     2 | 8.5µs → 4.0µs | 14.0µs → 5.0µs | `generate` |

##### `/src/curl/build/tests/tunit/tunits.c`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ---------- |
| -54.5% | -6.00µs | 100.0% | 11.0µs → 5.0µs |     2 | 5.5µs → 2.5µs | 9.0µs → 3.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_INTERFACE.3`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ---------- |
| -60.0% | -6.00µs | 100.0% | 10.0µs → 4.0µs |     2 | 5.0µs → 2.0µs | 8.0µs → 2.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLMOPT_SOCKETFUNCTION.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -55.6% | -5.00µs | 100.0% | 9.0µs → 4.0µs |     2 | 4.5µs → 2.0µs | 7.0µs → 2.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/libcurl-symbols.3`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ---------- |
| -50.0% | -5.00µs | 100.0% | 10.0µs → 5.0µs |     2 | 5.0µs → 2.5µs | 8.0µs → 3.0µs | `generate` |

##### `curltool`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ---------- |
| -20.0% | -5.00µs | 100.0% | 25.0µs → 20.0µs |     9 | 2.8µs → 2.2µs | 5.0µs → 3.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLINFO_STARTTRANSFER_TIME_T.3`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent     |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ---------- |
| -17.2% | -5.00µs | 100.0% | 29.0µs → 24.0µs |     2 | 14.5µs → 12.0µs | 27.0µs → 22.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLINFO_SPEED_DOWNLOAD_T.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -44.4% | -4.00µs | 100.0% | 9.0µs → 5.0µs |     2 | 4.5µs → 2.5µs | 7.0µs → 3.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLINFO_TLS_SESSION.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_EXPECT_100_TIMEOUT_MS.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_PROXY_KEYPASSWD.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_PROXY_SSL_VERIFYPEER.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_RTSP_CLIENT_CSEQ.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `generate` |

##### `curl_openssl_check_exists`

| Change |    Delta |      % |  Time | Count |  Mean |   Max | Parent      |
| -----: | -------: | -----: | ----: | ----: | ----: | ----: | ----------- |
| -16.2% | -22.00µs | 100.0% | 0.1ms |     2 | 0.1ms | 0.1ms | `configure` |

##### `check_c_source_runs`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent      |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
| -28.6% | -14.00µs | 100.0% | 49.0µs → 35.0µs |     1 | 49.0µs → 35.0µs | 49.0µs → 35.0µs | `configure` |

##### `curl_add_header_include`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent    |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | --------- |
| -30.4% | -14.00µs | 100.0% | 46.0µs → 32.0µs |     2 | 23.0µs → 16.0µs | 30.0µs → 16.0µs | `include` |

### Total time

#### Regressions

Thread spans with the largest increase in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |     Delta |             % |              Time |     Count |              Mean |               Max | Span                             |
| -----: | --------: | ------------: | ----------------: | --------: | ----------------: | ----------------: | -------------------------------- |
|  +4.1% | +384.13ms | 96.1% → 94.1% |     9.26s → 9.65s |         1 |     9.26s → 9.65s |     9.26s → 9.65s | `configure`                      |
| +26.7% | +308.04ms | 12.0% → 14.2% |     1.15s → 1.46s |        23 |   50.1ms → 63.5ms |  84.7ms → 132.6ms | `curl_internal_test`             |
|  +2.9% | +255.33ms | 90.0% → 87.1% |     8.68s → 8.93s | 141 → 140 |   61.6ms → 63.8ms | 131.3ms → 132.5ms | `try_compile`                    |
| +62.1% | +233.46ms |   3.9% → 5.9% | 375.7ms → 609.2ms |         1 | 375.7ms → 609.2ms | 375.7ms → 609.2ms | `generate`                       |
| +83.7% |  +40.14ms |   0.5% → 0.9% |   47.9ms → 88.1ms |         1 |   47.9ms → 88.1ms |   47.9ms → 88.1ms | `try_run`                        |
| +81.4% |  +39.97ms |   0.5% → 0.9% |   49.1ms → 89.1ms |         1 |   49.1ms → 89.1ms |   49.1ms → 89.1ms | `cmake_check_source_runs`        |
| +81.3% |  +39.95ms |   0.5% → 0.9% |   49.2ms → 89.1ms |         1 |   49.2ms → 89.1ms |   49.2ms → 89.1ms | `check_c_source_runs`            |
| +50.6% |  +39.68ms |   0.8% → 1.2% |  78.4ms → 118.1ms |         1 |  78.4ms → 118.1ms |  78.4ms → 118.1ms | `cmake_determine_compiler_abi`   |
| +23.9% |  +38.98ms |   1.7% → 2.0% | 162.8ms → 201.8ms |         1 | 162.8ms → 201.8ms | 162.8ms → 201.8ms | `project`                        |
|  +4.9% |  +36.58ms |   7.7% → 7.6% | 744.6ms → 781.2ms |   12 → 13 |   62.0ms → 60.1ms |  102.5ms → 82.1ms | `check_include_file_concat_curl` |
|  +4.9% |  +36.56ms |   7.7% → 7.6% | 744.2ms → 780.7ms |   12 → 13 |   62.0ms → 60.1ms |  102.5ms → 82.1ms | `check_include_files`            |
| +24.2% |  +36.29ms |   1.6% → 1.8% | 149.7ms → 186.0ms |         2 |   74.9ms → 93.0ms |   80.0ms → 98.7ms | `curl_openssl_check_exists`      |
| +23.8% |  +26.87ms |   1.2% → 1.4% | 112.8ms → 139.7ms |        16 |     7.1ms → 8.7ms |   49.1ms → 60.3ms | `add_subdirectory`               |
|  +6.1% |  +25.67ms |          4.4% | 422.1ms → 447.8ms |         7 |   60.3ms → 64.0ms |   81.2ms → 78.9ms | `cmake_check_source_compiles`    |
| +11.6% |  +25.50ms |   2.3% → 2.4% | 219.3ms → 244.8ms |        19 |   11.5ms → 12.9ms |   66.0ms → 70.0ms | `find_package`                   |
| +13.3% |  +20.47ms |   1.6% → 1.7% | 154.3ms → 174.8ms |         3 |   51.4ms → 58.3ms |   56.6ms → 68.9ms | `check_struct_has_member`        |
| +13.2% |  +20.39ms |   1.6% → 1.7% | 154.0ms → 174.4ms |         3 |   51.3ms → 58.1ms |   56.5ms → 68.7ms | `check_source_compiles`          |
|  +4.5% |  +16.10ms |   3.7% → 3.6% | 358.2ms → 374.4ms |       206 |     1.7ms → 1.8ms | 278.9ms → 283.0ms | `include`                        |
| +46.6% |  +14.54ms |   0.3% → 0.4% |   31.2ms → 45.7ms |         3 |   10.4ms → 15.2ms |   12.5ms → 17.7ms | `curl_dependency_option`         |
|  +0.6% |   +9.58ms | 17.9% → 16.9% |     1.73s → 1.74s |   25 → 24 |   69.0ms → 72.3ms |   95.3ms → 99.6ms | `check_function_exists`          |

##### Compilation

|   Change |     Delta |             % |              Time |     Count |              Mean |               Max | Span                                                                |
| -------: | --------: | ------------: | ----------------: | --------: | ----------------: | ----------------: | ------------------------------------------------------------------- |
|    +4.1% | +384.13ms | 96.1% → 94.1% |     9.26s → 9.65s |         1 |     9.26s → 9.65s |     9.26s → 9.65s | `configure`                                                         |
|    +2.9% | +255.33ms | 90.0% → 87.1% |     8.68s → 8.93s | 141 → 140 |   61.6ms → 63.8ms | 131.3ms → 132.5ms | `try_compile`                                                       |
|   +62.1% | +233.46ms |   3.9% → 5.9% | 375.7ms → 609.2ms |         1 | 375.7ms → 609.2ms | 375.7ms → 609.2ms | `generate`                                                          |
|   +83.7% |  +40.14ms |   0.5% → 0.9% |   47.9ms → 88.1ms |         1 |   47.9ms → 88.1ms |   47.9ms → 88.1ms | `try_run`                                                           |
|   +46.5% |   +1.16ms |         <0.1% |     2.5ms → 3.7ms |       960 |     2.6µs → 3.8µs |     0.1ms → 0.5ms | `libcurl_shared`                                                    |
|   +43.0% |   +1.04ms |         <0.1% |     2.4ms → 3.4ms |       132 |   18.3µs → 26.1µs |     0.2ms → 0.5ms | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                                   |
|  +194.5% |   +0.98ms |         <0.1% |     0.5ms → 1.5ms |       132 |    3.8µs → 11.3µs |     0.1ms → 0.5ms | `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                    |
|   +42.0% |   +0.65ms |         <0.1% |     1.5ms → 2.2ms |       132 |   11.7µs → 16.6µs |     0.2ms → 0.5ms | `$<BOOL:>`                                                          |
|  +177.7% |   +0.58ms |         <0.1% |     0.3ms → 0.9ms |       119 |     2.7µs → 7.6µs |    15.0µs → 0.6ms | `OpenSSL::Crypto`                                                   |
|   +19.7% |   +0.53ms |         <0.1% |     2.7ms → 3.2ms |     1,028 |     2.6µs → 3.1µs |     0.2ms → 0.4ms | `Threads::Threads`                                                  |
| +2388.2% |   +0.41ms |         <0.1% |    17.0µs → 0.4ms |         2 |     8.5µs → 0.2ms |    13.0µs → 0.4ms | `/src/curl/build/CMakeFiles/curl-ca-firefox`                        |
|   +53.6% |   +0.38ms |         <0.1% |     0.7ms → 1.1ms |       132 |     5.3µs → 8.2µs |     0.2ms → 0.4ms | `BOOL`                                                              |
|   +22.3% |   +0.29ms |         <0.1% |     1.3ms → 1.6ms |       136 |    9.4µs → 11.5µs |     0.1ms → 0.2ms | `$<BUILD_INTERFACE:/src/curl/include>`                              |
|   +12.1% |   +0.26ms |         <0.1% |     2.1ms → 2.4ms |       711 |     3.0µs → 3.4µs |     0.2ms → 0.3ms | `(unnamed)`                                                         |
|   +37.6% |   +0.25ms |         <0.1% |     0.7ms → 0.9ms |       136 |     4.9µs → 6.7µs |    35.0µs → 0.1ms | `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>` |
|   +35.8% |   +0.16ms |         <0.1% |     0.4ms → 0.6ms |       136 |     3.3µs → 4.5µs |    34.0µs → 0.1ms | `$<INSTALL_INTERFACE:include>`                                      |
|   +30.5% |   +0.16ms |         <0.1% |     0.5ms → 0.7ms |       136 |     3.8µs → 4.9µs |    32.0µs → 0.2ms | `BUILD_INTERFACE`                                                   |
|   +13.3% |   +0.13ms |         <0.1% |     1.0ms → 1.2ms | 469 → 471 |     2.2µs → 2.4µs |    17.0µs → 0.1ms | `TRUE`                                                              |
|   +32.2% |   +0.08ms |         <0.1% |     0.2ms → 0.3ms |        95 |     2.5µs → 3.4µs |     9.0µs → 0.1ms | `CURL::nghttp2`                                                     |
| +1040.0% |   +0.05ms |         <0.1% |     5.0µs → 0.1ms |         2 |    2.5µs → 28.5µs |     3.0µs → 0.1ms | `/src/curl/build/tests/CMakeFiles/test-am`                          |

##### Script

|  Change |     Delta |             % |              Time |         Count |              Mean |               Max | Span                             |
| ------: | --------: | ------------: | ----------------: | ------------: | ----------------: | ----------------: | -------------------------------- |
|  +26.7% | +308.04ms | 12.0% → 14.2% |     1.15s → 1.46s |            23 |   50.1ms → 63.5ms |  84.7ms → 132.6ms | `curl_internal_test`             |
|  +81.4% |  +39.97ms |   0.5% → 0.9% |   49.1ms → 89.1ms |             1 |   49.1ms → 89.1ms |   49.1ms → 89.1ms | `cmake_check_source_runs`        |
|  +81.3% |  +39.95ms |   0.5% → 0.9% |   49.2ms → 89.1ms |             1 |   49.2ms → 89.1ms |   49.2ms → 89.1ms | `check_c_source_runs`            |
|  +50.6% |  +39.68ms |   0.8% → 1.2% |  78.4ms → 118.1ms |             1 |  78.4ms → 118.1ms |  78.4ms → 118.1ms | `cmake_determine_compiler_abi`   |
|  +23.9% |  +38.98ms |   1.7% → 2.0% | 162.8ms → 201.8ms |             1 | 162.8ms → 201.8ms | 162.8ms → 201.8ms | `project`                        |
|   +4.9% |  +36.58ms |   7.7% → 7.6% | 744.6ms → 781.2ms |       12 → 13 |   62.0ms → 60.1ms |  102.5ms → 82.1ms | `check_include_file_concat_curl` |
|   +4.9% |  +36.56ms |   7.7% → 7.6% | 744.2ms → 780.7ms |       12 → 13 |   62.0ms → 60.1ms |  102.5ms → 82.1ms | `check_include_files`            |
|  +24.2% |  +36.29ms |   1.6% → 1.8% | 149.7ms → 186.0ms |             2 |   74.9ms → 93.0ms |   80.0ms → 98.7ms | `curl_openssl_check_exists`      |
|  +23.8% |  +26.87ms |   1.2% → 1.4% | 112.8ms → 139.7ms |            16 |     7.1ms → 8.7ms |   49.1ms → 60.3ms | `add_subdirectory`               |
|   +6.1% |  +25.67ms |          4.4% | 422.1ms → 447.8ms |             7 |   60.3ms → 64.0ms |   81.2ms → 78.9ms | `cmake_check_source_compiles`    |
|  +11.6% |  +25.50ms |   2.3% → 2.4% | 219.3ms → 244.8ms |            19 |   11.5ms → 12.9ms |   66.0ms → 70.0ms | `find_package`                   |
|  +13.3% |  +20.47ms |   1.6% → 1.7% | 154.3ms → 174.8ms |             3 |   51.4ms → 58.3ms |   56.6ms → 68.9ms | `check_struct_has_member`        |
|  +13.2% |  +20.39ms |   1.6% → 1.7% | 154.0ms → 174.4ms |             3 |   51.3ms → 58.1ms |   56.5ms → 68.7ms | `check_source_compiles`          |
|   +4.5% |  +16.10ms |   3.7% → 3.6% | 358.2ms → 374.4ms |           206 |     1.7ms → 1.8ms | 278.9ms → 283.0ms | `include`                        |
|  +46.6% |  +14.54ms |   0.3% → 0.4% |   31.2ms → 45.7ms |             3 |   10.4ms → 15.2ms |   12.5ms → 17.7ms | `curl_dependency_option`         |
|   +0.6% |   +9.58ms | 17.9% → 16.9% |     1.73s → 1.74s |       25 → 24 |   69.0ms → 72.3ms |   95.3ms → 99.6ms | `check_function_exists`          |
|  +15.9% |   +7.88ms |   0.5% → 0.6% |   49.6ms → 57.4ms |         7,664 |     6.5µs → 7.5µs |     0.7ms → 0.5ms | `if`                             |
| +131.0% |   +7.72ms |          0.1% |    5.9ms → 13.6ms |            13 |     0.5ms → 1.0ms |     1.0ms → 2.9ms | `curl_transform_makefile_inc`    |
|   +0.6% |   +5.82ms |   9.9% → 9.4% | 955.5ms → 961.3ms |            12 |   79.6ms → 80.1ms | 193.2ms → 206.5ms | `check_type_size`                |
|  +18.8% |   +5.77ms |   0.3% → 0.4% |   30.7ms → 36.5ms | 5,665 → 5,669 |     5.4µs → 6.4µs |     0.4ms → 0.6ms | `set`                            |

##### Other

| Change |   Delta |    % |              Time | Count |          Mean |             Max | Span              |
| -----: | ------: | ---: | ----------------: | ----: | ------------: | --------------: | ----------------- |
|  +4.2% | +4.27ms | 1.0% | 100.4ms → 104.7ms |    49 | 2.0ms → 2.1ms | 34.9ms → 31.7ms | `execute_process` |

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

##### Compilation

| Change |    Delta |     % |            Time | Count |            Mean |             Max | Span                                                                |
| -----: | -------: | ----: | --------------: | ----: | --------------: | --------------: | ------------------------------------------------------------------- |
| -34.6% |  -0.12ms | <0.1% |   0.3ms → 0.2ms |    77 |   4.4µs → 2.8µs |  0.1ms → 17.0µs | `/usr/include`                                                      |
| -11.7% | -35.00µs | <0.1% |           0.3ms |    95 |   3.1µs → 2.8µs |  0.1ms → 42.0µs | `CURL::OpenSSL_Crypto`                                              |
| -81.0% | -17.00µs | <0.1% |  21.0µs → 4.0µs |     2 |  10.5µs → 2.0µs |  19.0µs → 2.0µs | `/src/curl/build/tests/certs/test-localhost.nn.pub.pem`             |
| -80.0% | -16.00µs | <0.1% |  20.0µs → 4.0µs |     2 |  10.0µs → 2.0µs |  18.0µs → 2.0µs | `/src/curl/build/tests/certs/test-client-cert.pub.pem`              |
| -72.7% | -16.00µs | <0.1% |  22.0µs → 6.0µs |     2 |  11.0µs → 3.0µs |  19.0µs → 3.0µs | `/src/curl/build/tests/CMakeFiles/test-nonflaky`                    |
| -71.4% | -10.00µs | <0.1% |  14.0µs → 4.0µs |     2 |   7.0µs → 2.0µs |  12.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLOPT_SSL_FALSESTART.3`        |
| -52.9% |  -9.00µs | <0.1% |  17.0µs → 8.0µs |     2 |   8.5µs → 4.0µs |  14.0µs → 5.0µs | `CURL_STATICLIB;UNITTESTS`                                          |
| -54.5% |  -6.00µs | <0.1% |  11.0µs → 5.0µs |     2 |   5.5µs → 2.5µs |   9.0µs → 3.0µs | `/src/curl/build/tests/tunit/tunits.c`                              |
| -60.0% |  -6.00µs | <0.1% |  10.0µs → 4.0µs |     2 |   5.0µs → 2.0µs |   8.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLOPT_INTERFACE.3`             |
| -55.6% |  -5.00µs | <0.1% |   9.0µs → 4.0µs |     2 |   4.5µs → 2.0µs |   7.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLMOPT_SOCKETFUNCTION.3`       |
| -50.0% |  -5.00µs | <0.1% |  10.0µs → 5.0µs |     2 |   5.0µs → 2.5µs |   8.0µs → 3.0µs | `/src/curl/build/docs/libcurl/libcurl-symbols.3`                    |
| -20.0% |  -5.00µs | <0.1% | 25.0µs → 20.0µs |     9 |   2.8µs → 2.2µs |   5.0µs → 3.0µs | `curltool`                                                          |
| -17.2% |  -5.00µs | <0.1% | 29.0µs → 24.0µs |     2 | 14.5µs → 12.0µs | 27.0µs → 22.0µs | `/src/curl/build/docs/libcurl/opts/CURLINFO_STARTTRANSFER_TIME_T.3` |
| -44.4% |  -4.00µs | <0.1% |   9.0µs → 5.0µs |     2 |   4.5µs → 2.5µs |   7.0µs → 3.0µs | `/src/curl/build/docs/libcurl/opts/CURLINFO_SPEED_DOWNLOAD_T.3`     |
| -50.0% |  -4.00µs | <0.1% |   8.0µs → 4.0µs |     2 |   4.0µs → 2.0µs |   6.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLINFO_TLS_SESSION.3`          |
| -50.0% |  -4.00µs | <0.1% |   8.0µs → 4.0µs |     2 |   4.0µs → 2.0µs |   6.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLOPT_EXPECT_100_TIMEOUT_MS.3` |
| -50.0% |  -4.00µs | <0.1% |   8.0µs → 4.0µs |     2 |   4.0µs → 2.0µs |   6.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLOPT_PROXY_KEYPASSWD.3`       |
| -50.0% |  -4.00µs | <0.1% |   8.0µs → 4.0µs |     2 |   4.0µs → 2.0µs |   6.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLOPT_PROXY_SSL_VERIFYPEER.3`  |
| -50.0% |  -4.00µs | <0.1% |   8.0µs → 4.0µs |     2 |   4.0µs → 2.0µs |   6.0µs → 2.0µs | `/src/curl/build/docs/libcurl/opts/CURLOPT_RTSP_CLIENT_CSEQ.3`      |
| -36.4% |  -4.00µs | <0.1% |  11.0µs → 7.0µs |     2 |   5.5µs → 3.5µs |   8.0µs → 4.0µs | `/src/curl/build/tests/certs/CMakeFiles/clean-certs`                |

##### Script

| Change |    Delta |             % |              Time |   Count |            Mean |              Max | Span                                 |
| -----: | -------: | ------------: | ----------------: | ------: | --------------: | ---------------: | ------------------------------------ |
|  -4.2% | -60.95ms | 15.0% → 13.5% |     1.45s → 1.39s | 60 → 58 | 24.1ms → 23.9ms |  94.3ms → 97.5ms | `check_include_file`                 |
|  -1.9% | -45.26ms | 24.2% → 22.3% |     2.33s → 2.29s | 34 → 35 | 68.7ms → 65.4ms | 132.4ms → 98.1ms | `__check_symbol_exists_impl`         |
|  -1.9% | -44.18ms | 24.3% → 22.4% |     2.34s → 2.30s | 34 → 35 | 68.9ms → 65.7ms | 132.7ms → 98.3ms | `check_symbol_exists`                |
|  -3.0% | -24.83ms |   8.6% → 7.8% | 829.7ms → 804.9ms |      12 | 69.1ms → 67.1ms | 96.4ms → 102.1ms | `__check_type_size_impl`             |
| -42.4% |  -6.20ms |   0.2% → 0.1% |    14.6ms → 8.4ms |       9 |   1.6ms → 0.9ms |    4.3ms → 1.3ms | `_pkgconfig_invoke`                  |
| -26.3% |  -5.90ms |          0.2% |   22.4ms → 16.5ms |       9 |   2.5ms → 1.8ms |    4.9ms → 3.1ms | `pkg_get_variable`                   |
|  -8.0% |  -4.51ms |   0.6% → 0.5% |   56.0ms → 51.5ms |       1 | 56.0ms → 51.5ms |  56.0ms → 51.5ms | `cmake_determine_compiler_id`        |
| -17.6% |  -3.74ms |          0.2% |   21.3ms → 17.6ms |       3 |   7.1ms → 5.9ms |    9.4ms → 6.7ms | `_pkgconfig_get_combined_flags`      |
|  -5.0% |  -2.58ms |          0.5% |   51.4ms → 48.8ms |       1 | 51.4ms → 48.8ms |  51.4ms → 48.8ms | `__determine_compiler_id_test`       |
| -83.3% |  -2.39ms |         <0.1% |     2.9ms → 0.5ms |       1 |   2.9ms → 0.5ms |    2.9ms → 0.5ms | `__compiler_gnu`                     |
|  -4.8% |  -2.26ms |   0.5% → 0.4% |   46.9ms → 44.6ms |       1 | 46.9ms → 44.6ms |  46.9ms → 44.6ms | `cmake_determine_compiler_id_build`  |
|  -3.4% |  -1.77ms |          0.5% |   51.5ms → 49.8ms |       1 | 51.5ms → 49.8ms |  51.5ms → 49.8ms | `check_library_exists`               |
| -40.8% |  -1.09ms |         <0.1% |     2.7ms → 1.6ms |      16 |   0.2ms → 0.1ms |    1.6ms → 0.7ms | `add_library`                        |
| -54.8% |  -0.85ms |         <0.1% |     1.6ms → 0.7ms |       1 |   1.6ms → 0.7ms |    1.6ms → 0.7ms | `_cmake_find_compiler_sysroot`       |
|  -8.5% |  -0.48ms |  0.1% → <0.1% |     5.6ms → 5.1ms | 34 → 35 |   0.2ms → 0.1ms |    1.6ms → 0.7ms | `__check_symbol_exists_filter_flags` |
|  -2.2% |  -0.33ms |   0.2% → 0.1% |   14.6ms → 14.3ms |       1 | 14.6ms → 14.3ms |  14.6ms → 14.3ms | `cmake_parse_implicit_link_info2`    |
|  -7.4% |  -0.32ms |         <0.1% |     4.4ms → 4.1ms |       1 |   4.4ms → 4.1ms |    4.4ms → 4.1ms | `cmake_determine_compiler_id_check`  |
|  -5.8% |  -0.21ms |         <0.1% |     3.7ms → 3.5ms |      27 |           0.1ms |    0.3ms → 0.2ms | `cmake_parse_implicit_include_line`  |
| -31.5% |  -0.21ms |         <0.1% |     0.7ms → 0.5ms |      47 |  14.1µs → 9.7µs |   0.1ms → 36.0µs | `include_guard`                      |
| -12.3% |  -0.19ms |         <0.1% |     1.5ms → 1.3ms |      10 |   0.2ms → 0.1ms |    0.3ms → 0.2ms | `cmake_pop_check_state`              |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `curl_internal_test`

|  Change |     Delta |             % |              Time |  Count |            Mean |              Max | Attribute      | Value                           |
| ------: | --------: | ------------: | ----------------: | -----: | --------------: | ---------------: | -------------- | ------------------------------- |
|     new | +853.05ms |  0.0% → 58.4% |     0ms → 853.0ms | 0 → 13 |    0ms → 65.6ms |    0ms → 132.6ms | `location`     | `/src/curl/CMakeLists.txt:1787` |
| removed | -705.61ms |  61.2% → 0.0% |     705.6ms → 0ms | 13 → 0 |    54.3ms → 0ms |     84.7ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1734` |
| removed | -151.23ms |  13.1% → 0.0% |     151.2ms → 0ms |  3 → 0 |    50.4ms → 0ms |     79.5ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1744` |
|     new | +150.57ms |  0.0% → 10.3% |     0ms → 150.6ms |  0 → 3 |    0ms → 50.2ms |     0ms → 81.2ms | `location`     | `/src/curl/CMakeLists.txt:1797` |
|     new |  +86.40ms |   0.0% → 5.9% |      0ms → 86.4ms |  0 → 1 |    0ms → 86.4ms |     0ms → 86.4ms | `location`     | `/src/curl/CMakeLists.txt:1818` |
|  +20.9% | +147.44ms | 61.2% → 58.4% | 705.6ms → 853.0ms |     13 | 54.3ms → 65.6ms | 84.7ms → 132.6ms | `functionArgs` | `${_curl_test}`                 |
|  +91.8% |  +41.14ms |   3.9% → 5.9% |   44.8ms → 86.0ms |      1 | 44.8ms → 86.0ms |  44.8ms → 86.0ms | `functionArgs` | `HAVE_GLIBC_STRERROR_R`         |
| +113.7% |  +33.41ms |   2.6% → 4.3% |   29.4ms → 62.8ms |      1 | 29.4ms → 62.8ms |  29.4ms → 62.8ms | `functionArgs` | `HAVE_FSETXATTR_6`              |
| +122.6% |  +28.77ms |   2.0% → 3.6% |   23.5ms → 52.2ms |      1 | 23.5ms → 52.2ms |  23.5ms → 52.2ms | `functionArgs` | `HAVE_TIME_T_UNSIGNED`          |
|  +40.8% |  +25.05ms |   5.3% → 5.9% |   61.4ms → 86.4ms |      1 | 61.4ms → 86.4ms |  61.4ms → 86.4ms | `functionArgs` | `HAVE_FILE_OFFSET_BITS`         |

##### `try_compile`

|  Change |     Delta |             % |              Time |   Count |            Mean |              Max | Attribute      | Value                                                                                                                                                                                                                                                                                                                                                                                                |
| ------: | --------: | ------------: | ----------------: | ------: | --------------: | ---------------: | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +26.7% | +307.25ms | 13.2% → 16.3% |     1.15s → 1.46s |      23 | 50.0ms → 63.3ms | 84.5ms → 132.5ms | `location`     | `/src/curl/CMake/Macros.cmake:44`                                                                                                                                                                                                                                                                                                                                                                    |
|   -4.7% |  -67.65ms | 16.5% → 15.3% |     1.43s → 1.37s | 26 → 24 | 55.1ms → 56.9ms |  93.9ms → 96.4ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckIncludeFile.cmake:157`                                                                                                                                                                                                                                                                                                                                      |
|   -2.1% |  -48.53ms | 26.6% → 25.3% |     2.31s → 2.26s | 34 → 35 | 67.9ms → 64.6ms | 131.3ms → 97.6ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:171`                                                                                                                                                                                                                                                                                                                                     |
|  +62.9% |  +34.31ms |   0.6% → 1.0% |   54.5ms → 88.8ms |       1 | 54.5ms → 88.8ms |  54.5ms → 88.8ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeDetermineCompilerABI.cmake:123`                                                                                                                                                                                                                                                                                                                             |
|   +4.6% |  +34.20ms |   8.5% → 8.6% | 736.1ms → 770.4ms | 12 → 13 | 61.3ms → 59.3ms | 101.9ms → 81.4ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckIncludeFiles.cmake:184`                                                                                                                                                                                                                                                                                                                                     |
|     new |  +81.84ms |   0.0% → 0.9% |      0ms → 81.8ms |   0 → 1 |    0ms → 81.8ms |     0ms → 81.8ms | `functionArgs` | `HAVE_EXPLICIT_BZERO SOURCE_FROM_VAR CheckSymbolExists.c _CSE_SOURCE COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CSE_ADD_LINK_OPTIONS} ${_CSE_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSE_EXTRA_CMAKE_ARGUMENTS} -DCMAKE_SKIP_RPATH:BOOL=${CMAKE_SKIP_RPATH} ${_CSE_INCLUDE_DIRECTORIES} ${_CSE_LINK_DIRECTORIES}`                          |
|     new |  +80.00ms |   0.0% → 0.9% |      0ms → 80.0ms |   0 → 1 |    0ms → 80.0ms |     0ms → 80.0ms | `functionArgs` | `HAVE_NETINET_IP_H SOURCE_FROM_VAR ${src} _src_content COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CIF_ADD_LINK_OPTIONS} ${_CIF_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CIF_INCLUDE_DIRECTORIES} ${_CIF_LINK_DIRECTORIES}`                                                                                                                  |
| removed |  -72.13ms |   0.8% → 0.0% |      72.1ms → 0ms |   1 → 0 |    72.1ms → 0ms |     72.1ms → 0ms | `functionArgs` | `HAVE_LINUX_TCP_H SOURCE_FROM_VAR CheckIncludeFile.c _CIF_SOURCE_CONTENT COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CIF_ADD_LINK_OPTIONS} ${_CIF_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CIF_INCLUDE_DIRECTORIES} ${_CIF_LINK_DIRECTORIES}`                                                                                                |
| removed |  -67.74ms |   0.8% → 0.0% |      67.7ms → 0ms |   1 → 0 |    67.7ms → 0ms |     67.7ms → 0ms | `functionArgs` | `HAVE_MEMSET_EXPLICIT SOURCE_FROM_FILE ${_cfe_source} ${CMAKE_ROOT}/Modules/CheckFunctionExists.c COMPILE_DEFINITIONS -DCHECK_FUNCTION_EXISTS=memset_explicit ${CMAKE_REQUIRED_DEFINITIONS} ${_CFE_ADD_LINK_OPTIONS} ${_CFE_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSC_EXTRA_CMAKE_ARGUMENTS} ${_CFE_INCLUDE_DIRECTORIES} ${_CFE_LINK_DIRECTORIES}` |
| removed |  -65.80ms |   0.8% → 0.0% |      65.8ms → 0ms |   1 → 0 |    65.8ms → 0ms |     65.8ms → 0ms | `functionArgs` | `HAVE_NETINET_IP_H SOURCE_FROM_VAR CheckIncludeFile.c _CIF_SOURCE_CONTENT COMPILE_DEFINITIONS ${CMAKE_REQUIRED_DEFINITIONS} ${_CIF_ADD_LINK_OPTIONS} ${_CIF_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CIF_INCLUDE_DIRECTORIES} ${_CIF_LINK_DIRECTORIES}`                                                                                               |

##### `try_run`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Attribute      | Value                                                                                                                                                                                                                                                                                                                                                                                       |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +83.7% | +40.14ms | 100.0% | 47.9ms → 88.1ms |     1 | 47.9ms → 88.1ms | 47.9ms → 88.1ms | `functionArgs` | `${_var}_EXITCODE ${_var}_COMPILED SOURCE_FROM_VAR src.${_SRC_EXT} _source COMPILE_DEFINITIONS -D${_var} ${CMAKE_REQUIRED_DEFINITIONS} ${_CSR_ADD_LINK_OPTIONS} ${_CSR_ADD_LINK_LIBRARIES} CMAKE_FLAGS -DCOMPILE_DEFINITIONS:STRING=${CMAKE_REQUIRED_FLAGS} ${_CSR_EXTRA_CMAKE_ARGUMENTS} -DCMAKE_SKIP_RPATH:BOOL=${CMAKE_SKIP_RPATH} ${_CSR_INCLUDE_DIRECTORIES} ${_CSR_LINK_DIRECTORIES}` |
| +83.7% | +40.14ms | 100.0% | 47.9ms → 88.1ms |     1 | 47.9ms → 88.1ms | 47.9ms → 88.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/Internal/CheckSourceRuns.cmake:76`                                                                                                                                                                                                                                                                                                                      |

##### `cmake_check_source_runs`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Attribute      | Value                                                                                                                                                         |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +81.4% | +39.97ms | 100.0% | 49.1ms → 89.1ms |     1 | 49.1ms → 89.1ms | 49.1ms → 89.1ms | `functionArgs` | `C      int main(int argc, char *argv[])     {       (void)argc;       argv[0][0] = ' ';       return (argv[0][0] == ' ') ? 0 : 1;     } HAVE_WRITABLE_ARGV ` |
| +81.4% | +39.97ms | 100.0% | 49.1ms → 89.1ms |     1 | 49.1ms → 89.1ms | 49.1ms → 89.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckCSourceRuns.cmake:88`                                                                                                |

##### `check_c_source_runs`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Attribute      | Value                                                                                                                                                      |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     new | +89.11ms | 0.0% → 100.0% |    0ms → 89.1ms | 0 → 1 |    0ms → 89.1ms |    0ms → 89.1ms | `location`     | `/src/curl/CMakeLists.txt:1852`                                                                                                                            |
| removed | -49.15ms | 100.0% → 0.0% |    49.2ms → 0ms | 1 → 0 |    49.2ms → 0ms |    49.2ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1799`                                                                                                                            |
|  +81.3% | +39.95ms |        100.0% | 49.2ms → 89.1ms |     1 | 49.2ms → 89.1ms | 49.2ms → 89.1ms | `functionArgs` | `     int main(int argc, char *argv[])     {       (void)argc;       argv[0][0] = ' ';       return (argv[0][0] == ' ') ? 0 : 1;     } HAVE_WRITABLE_ARGV` |

##### `cmake_determine_compiler_abi`

| Change |    Delta |      % |             Time | Count |             Mean |              Max | Attribute      | Value                                                            |
| -----: | -------: | -----: | ---------------: | ----: | ---------------: | ---------------: | -------------- | ---------------------------------------------------------------- |
| +50.6% | +39.68ms | 100.0% | 78.4ms → 118.1ms |     1 | 78.4ms → 118.1ms | 78.4ms → 118.1ms | `functionArgs` | `C ${CMAKE_ROOT}/Modules/CMakeCCompilerABI.c`                    |
| +50.6% | +39.68ms | 100.0% | 78.4ms → 118.1ms |     1 | 78.4ms → 118.1ms | 78.4ms → 118.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeTestCCompiler.cmake:26` |

##### `project`

| Change |    Delta |      % |              Time | Count |              Mean |               Max | Attribute      | Value                                           |
| -----: | -------: | -----: | ----------------: | ----: | ----------------: | ----------------: | -------------- | ----------------------------------------------- |
| +23.9% | +38.98ms | 100.0% | 162.8ms → 201.8ms |     1 | 162.8ms → 201.8ms | 162.8ms → 201.8ms | `functionArgs` | `CURL VERSION ${_curl_version_sem} LANGUAGES C` |
| +23.9% | +38.98ms | 100.0% | 162.8ms → 201.8ms |     1 | 162.8ms → 201.8ms | 162.8ms → 201.8ms | `location`     | `/src/curl/CMakeLists.txt:65`                   |

##### `check_include_file_concat_curl`

|  Change |     Delta |            % |             Time | Count |             Mean |              Max | Attribute      | Value                            |
| ------: | --------: | -----------: | ---------------: | ----: | ---------------: | ---------------: | -------------- | -------------------------------- |
| removed | -102.53ms | 13.8% → 0.0% |    102.5ms → 0ms | 1 → 0 |    102.5ms → 0ms |    102.5ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1537`  |
| removed |  -83.15ms | 11.2% → 0.0% |     83.1ms → 0ms | 1 → 0 |     83.1ms → 0ms |     83.1ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1547`  |
|     new |  +82.11ms | 0.0% → 10.5% |     0ms → 82.1ms | 0 → 1 |     0ms → 82.1ms |     0ms → 82.1ms | `location`     | `/src/curl/CMakeLists.txt:1616`  |
|     new |  +81.83ms | 0.0% → 10.5% |     0ms → 81.8ms | 0 → 1 |     0ms → 81.8ms |     0ms → 81.8ms | `location`     | `/src/curl/CMakeLists.txt:1605`  |
| removed |  -78.58ms | 10.6% → 0.0% |     78.6ms → 0ms | 1 → 0 |     78.6ms → 0ms |     78.6ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1539`  |
|     new |  +81.83ms | 0.0% → 10.5% |     0ms → 81.8ms | 0 → 1 |     0ms → 81.8ms |     0ms → 81.8ms | `functionArgs` | `netinet/ip.h HAVE_NETINET_IP_H` |
|  -35.6% |  -36.46ms | 13.8% → 8.5% | 102.5ms → 66.1ms |     1 | 102.5ms → 66.1ms | 102.5ms → 66.1ms | `functionArgs` | `sys/select.h HAVE_SYS_SELECT_H` |
|  -36.7% |  -30.50ms | 11.2% → 6.7% |  83.1ms → 52.7ms |     1 |  83.1ms → 52.7ms |  83.1ms → 52.7ms | `functionArgs` | `libgen.h HAVE_LIBGEN_H`         |
|  -37.2% |  -29.25ms | 10.6% → 6.3% |  78.6ms → 49.3ms |     1 |  78.6ms → 49.3ms |  78.6ms → 49.3ms | `functionArgs` | `sys/types.h HAVE_SYS_TYPES_H`   |
|  +54.8% |  +29.06ms | 7.1% → 10.5% |  53.0ms → 82.1ms |     1 |  53.0ms → 82.1ms |  53.0ms → 82.1ms | `functionArgs` | `unistd.h HAVE_UNISTD_H`         |

##### `check_include_files`

| Change |    Delta |            % |              Time |   Count |             Mean |              Max | Attribute      | Value                                             |
| -----: | -------: | -----------: | ----------------: | ------: | ---------------: | ---------------: | -------------- | ------------------------------------------------- |
|    new | +81.78ms | 0.0% → 10.5% |      0ms → 81.8ms |   0 → 1 |     0ms → 81.8ms |     0ms → 81.8ms | `functionArgs` | `${CURL_INCLUDES};netinet/ip.h HAVE_NETINET_IP_H` |
| -35.6% | -36.45ms | 13.8% → 8.5% |  102.5ms → 66.0ms |       1 | 102.5ms → 66.0ms | 102.5ms → 66.0ms | `functionArgs` | `${CURL_INCLUDES};sys/select.h HAVE_SYS_SELECT_H` |
| -36.7% | -30.49ms | 11.2% → 6.7% |   83.1ms → 52.6ms |       1 |  83.1ms → 52.6ms |  83.1ms → 52.6ms | `functionArgs` | `${CURL_INCLUDES};libgen.h HAVE_LIBGEN_H`         |
| -37.2% | -29.25ms | 10.6% → 6.3% |   78.6ms → 49.3ms |       1 |  78.6ms → 49.3ms |  78.6ms → 49.3ms | `functionArgs` | `${CURL_INCLUDES};sys/types.h HAVE_SYS_TYPES_H`   |
| +54.8% | +29.07ms | 7.1% → 10.5% |   53.0ms → 82.1ms |       1 |  53.0ms → 82.1ms |  53.0ms → 82.1ms | `functionArgs` | `${CURL_INCLUDES};unistd.h HAVE_UNISTD_H`         |
|  +4.9% | +36.56ms |       100.0% | 744.2ms → 780.7ms | 12 → 13 |  62.0ms → 60.1ms | 102.5ms → 82.1ms | `location`     | `/src/curl/CMake/Macros.cmake:31`                 |

##### `curl_openssl_check_exists`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Attribute      | Value                                                |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------- | ---------------------------------------------------- |
|     new | +98.68ms |  0.0% → 53.0% |    0ms → 98.7ms | 0 → 1 |    0ms → 98.7ms |    0ms → 98.7ms | `location`     | `/src/curl/CMakeLists.txt:1109`                      |
|     new | +87.34ms |  0.0% → 47.0% |    0ms → 87.3ms | 0 → 1 |    0ms → 87.3ms |    0ms → 87.3ms | `location`     | `/src/curl/CMakeLists.txt:1112`                      |
| removed | -79.97ms |  53.4% → 0.0% |    80.0ms → 0ms | 1 → 0 |    80.0ms → 0ms |    80.0ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1060`                      |
| removed | -69.77ms |  46.6% → 0.0% |    69.8ms → 0ms | 1 → 0 |    69.8ms → 0ms |    69.8ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1063`                      |
|  +23.4% | +18.72ms | 53.4% → 53.0% | 80.0ms → 98.7ms |     1 | 80.0ms → 98.7ms | 80.0ms → 98.7ms | `functionArgs` | `DES_ecb_encrypt openssl/des.h HAVE_DES_ECB_ENCRYPT` |
|  +25.2% | +17.58ms | 46.6% → 47.0% | 69.8ms → 87.3ms |     1 | 69.8ms → 87.3ms | 69.8ms → 87.3ms | `functionArgs` | `SSL_set0_wbio HAVE_SSL_SET0_WBIO`                   |

##### `add_subdirectory`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Attribute      | Value                           |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------- | ------------------------------- |
|     new | +60.32ms |  0.0% → 43.2% |    0ms → 60.3ms | 0 → 1 |    0ms → 60.3ms |    0ms → 60.3ms | `location`     | `/src/curl/CMakeLists.txt:1987` |
| removed | -49.08ms |  43.5% → 0.0% |    49.1ms → 0ms | 1 → 0 |    49.1ms → 0ms |    49.1ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1941` |
|     new | +47.18ms |  0.0% → 33.8% |    0ms → 47.2ms | 0 → 1 |    0ms → 47.2ms |    0ms → 47.2ms | `location`     | `/src/curl/CMakeLists.txt:2000` |
| removed | -42.57ms |  37.7% → 0.0% |    42.6ms → 0ms | 1 → 0 |    42.6ms → 0ms |    42.6ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1954` |
|     new | +21.80ms |  0.0% → 15.6% |    0ms → 21.8ms | 0 → 1 |    0ms → 21.8ms |    0ms → 21.8ms | `location`     | `/src/curl/CMakeLists.txt:2004` |
|  +22.9% | +11.24ms | 43.5% → 43.2% | 49.1ms → 60.3ms |     1 | 49.1ms → 60.3ms | 49.1ms → 60.3ms | `functionArgs` | `docs`                          |
|  +20.6% |  +9.63ms | 41.4% → 40.3% | 46.7ms → 56.3ms |     1 | 46.7ms → 56.3ms | 46.7ms → 56.3ms | `functionArgs` | `libcurl`                       |
|  +62.3% |  +8.37ms | 11.9% → 15.6% | 13.4ms → 21.8ms |     1 | 13.4ms → 21.8ms | 13.4ms → 21.8ms | `functionArgs` | `tests`                         |
|  +17.1% |  +6.55ms | 33.9% → 32.1% | 38.2ms → 44.8ms |     1 | 38.2ms → 44.8ms | 38.2ms → 44.8ms | `functionArgs` | `opts`                          |
|  +10.8% |  +4.61ms | 37.7% → 33.8% | 42.6ms → 47.2ms |     1 | 42.6ms → 47.2ms | 42.6ms → 47.2ms | `functionArgs` | `docs/examples`                 |

##### `cmake_check_source_compiles`

| Change |    Delta |             % |              Time | Count |            Mean |             Max | Attribute      | Value                                                                                                                                                                                                                                                                                                                                                        |
| -----: | -------: | ------------: | ----------------: | ----: | --------------: | --------------: | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| +13.4% | +20.65ms | 36.4% → 38.9% | 153.7ms → 174.3ms |     3 | 51.2ms → 58.1ms | 56.2ms → 68.7ms | `functionArgs` | `${_lang} ${_source} ${_var} ${ARGN}`                                                                                                                                                                                                                                                                                                                        |
| +32.0% | +19.11ms | 14.2% → 17.6% |   59.8ms → 78.9ms |     1 | 59.8ms → 78.9ms | 59.8ms → 78.9ms | `functionArgs` | `C #undef inline   #ifdef _MSC_VER   #include <winsock2.h>   #endif   #ifndef _WIN32   #include <sys/time.h>   #endif   #include <time.h>   int main(void)   {     struct timeval ts;     ts.tv_sec  = 0;     ts.tv_usec = 0;     (void)ts;     return 0;   } HAVE_STRUCT_TIMEVAL `                                                                          |
| -20.1% | -16.31ms | 19.2% → 14.5% |   81.2ms → 64.9ms |     1 | 81.2ms → 64.9ms | 81.2ms → 64.9ms | `functionArgs` | `C #undef inline     #ifndef _WIN32     #include <sys/socket.h>     #include <sys/time.h>     #endif       #include <netdb.h>     int main(void)     {     #ifndef h_errno       #error force compilation error     #endif       return 0;     } HAVE_H_ERRNO `                                                                                              |
|  +7.4% |  +4.65ms | 14.8% → 15.0% |   62.5ms → 67.1ms |     1 | 62.5ms → 67.1ms | 62.5ms → 67.1ms | `functionArgs` | `C #include <pthread.h>  static void* test_func(void* data) {   return data; }  int main(void) {   pthread_t thread;   pthread_create(&thread, NULL, test_func, NULL);   pthread_detach(thread);   pthread_cancel(thread);   pthread_join(thread, NULL);   pthread_atfork(NULL, NULL, NULL);   pthread_exit(NULL);    return 0; }  CMAKE_HAVE_LIBC_PTHREAD ` |
|  -3.8% |  -2.44ms | 15.4% → 14.0% |   65.0ms → 62.5ms |     1 | 65.0ms → 62.5ms | 65.0ms → 62.5ms | `functionArgs` | `C #undef inline       #include <sys/types.h>     #include <sys/time.h>     #include <time.h>     int main(void)     {       struct timespec ts;       (void)clock_gettime(CLOCK_MONOTONIC_RAW, &ts);       return 0;     } HAVE_CLOCK_GETTIME_MONOTONIC_RAW `                                                                                               |
| +13.4% | +20.65ms | 36.4% → 38.9% | 153.7ms → 174.3ms |     3 | 51.2ms → 58.1ms | 56.2ms → 68.7ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckSourceCompiles.cmake:212`                                                                                                                                                                                                                                                                                           |
|  +1.9% |  +5.01ms | 63.6% → 61.1% | 268.4ms → 273.4ms |     4 | 67.1ms → 68.4ms | 81.2ms → 78.9ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckCSourceCompiles.cmake:103`                                                                                                                                                                                                                                                                                          |

##### `find_package`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Attribute      | Value                           |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------- | ------------------------------- |
|     new | +70.03ms |  0.0% → 28.6% |    0ms → 70.0ms | 0 → 1 |    0ms → 70.0ms |    0ms → 70.0ms | `location`     | `/src/curl/CMakeLists.txt:638`  |
| removed | -66.02ms |  30.1% → 0.0% |    66.0ms → 0ms | 1 → 0 |    66.0ms → 0ms |    66.0ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:627`  |
|     new | +29.41ms |  0.0% → 12.0% |    0ms → 29.4ms | 0 → 1 |    0ms → 29.4ms |    0ms → 29.4ms | `location`     | `/src/curl/CMakeLists.txt:827`  |
| removed | -25.61ms |  11.7% → 0.0% |    25.6ms → 0ms | 1 → 0 |    25.6ms → 0ms |    25.6ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1293` |
| removed | -24.95ms |  11.4% → 0.0% |    25.0ms → 0ms | 1 → 0 |    25.0ms → 0ms |    25.0ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:816`  |
|  +61.4% |  +6.57ms |   4.9% → 7.1% | 10.7ms → 17.3ms |     1 | 10.7ms → 17.3ms | 10.7ms → 17.3ms | `functionArgs` | `Zstd MODULE`                   |
|  +53.5% |  +6.10ms |   5.2% → 7.2% | 11.4ms → 17.5ms |     1 | 11.4ms → 17.5ms | 11.4ms → 17.5ms | `functionArgs` | `LDAP MODULE`                   |
|  -35.5% |  -5.91ms |   7.6% → 4.4% | 16.6ms → 10.7ms |     1 | 16.6ms → 10.7ms | 16.6ms → 10.7ms | `functionArgs` | `Libssh2 MODULE`                |
|  +73.5% |  +5.71ms |   3.5% → 5.5% |  7.8ms → 13.5ms |     1 |  7.8ms → 13.5ms |  7.8ms → 13.5ms | `functionArgs` | `ZLIB MODULE`                   |
|  +11.8% |  +5.58ms | 21.5% → 21.6% | 47.2ms → 52.8ms |     8 |   5.9ms → 6.6ms |  10.9ms → 8.6ms | `functionArgs` | `PkgConfig QUIET`               |

##### `check_struct_has_member`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Attribute      | Value                                                                            |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------- | -------------------------------------------------------------------------------- |
|     new | +68.85ms |  0.0% → 39.4% |    0ms → 68.9ms | 0 → 1 |    0ms → 68.9ms |    0ms → 68.9ms | `location`     | `/src/curl/CMakeLists.txt:692`                                                   |
|     new | +61.16ms |  0.0% → 35.0% |    0ms → 61.2ms | 0 → 1 |    0ms → 61.2ms |    0ms → 61.2ms | `location`     | `/src/curl/CMakeLists.txt:691`                                                   |
| removed | -56.57ms |  36.7% → 0.0% |    56.6ms → 0ms | 1 → 0 |    56.6ms → 0ms |    56.6ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1392`                                                  |
| removed | -49.55ms |  32.1% → 0.0% |    49.5ms → 0ms | 1 → 0 |    49.5ms → 0ms |    49.5ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:680`                                                   |
| removed | -48.20ms |  31.2% → 0.0% |    48.2ms → 0ms | 1 → 0 |    48.2ms → 0ms |    48.2ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:681`                                                   |
|  +42.9% | +20.65ms | 31.2% → 39.4% | 48.2ms → 68.9ms |     1 | 48.2ms → 68.9ms | 48.2ms → 68.9ms | `functionArgs` | `struct sockaddr_in6 sin6_addr netinet/in.h HAVE_SOCKADDR_IN6_SIN6_ADDR`         |
|  -20.8% | -11.79ms | 36.7% → 25.6% | 56.6ms → 44.8ms |     1 | 56.6ms → 44.8ms | 56.6ms → 44.8ms | `functionArgs` | `struct sockaddr_un sun_path sys/un.h USE_UNIX_SOCKETS`                          |
|  +23.4% | +11.61ms | 32.1% → 35.0% | 49.5ms → 61.2ms |     1 | 49.5ms → 61.2ms | 49.5ms → 61.2ms | `functionArgs` | `struct sockaddr_in6 sin6_scope_id netinet/in.h HAVE_SOCKADDR_IN6_SIN6_SCOPE_ID` |

##### `check_source_compiles`

| Change |    Delta |             % |              Time | Count |            Mean |             Max | Attribute      | Value                                                                   |
| -----: | -------: | ------------: | ----------------: | ----: | --------------: | --------------: | -------------- | ----------------------------------------------------------------------- |
| +42.9% | +20.65ms | 31.2% → 39.4% |   48.1ms → 68.7ms |     1 | 48.1ms → 68.7ms | 48.1ms → 68.7ms | `functionArgs` | `C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} HAVE_SOCKADDR_IN6_SIN6_ADDR`     |
| -20.9% | -11.78ms | 36.7% → 25.6% |   56.5ms → 44.7ms |     1 | 56.5ms → 44.7ms | 56.5ms → 44.7ms | `functionArgs` | `C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} USE_UNIX_SOCKETS`                |
| +23.3% | +11.52ms | 32.1% → 35.0% |   49.4ms → 61.0ms |     1 | 49.4ms → 61.0ms | 49.4ms → 61.0ms | `functionArgs` | `C ${_CHECK_STRUCT_MEMBER_SOURCE_CODE} HAVE_SOCKADDR_IN6_SIN6_SCOPE_ID` |
| +13.2% | +20.39ms |        100.0% | 154.0ms → 174.4ms |     3 | 51.3ms → 58.1ms | 56.5ms → 68.7ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckStructHasMember.cmake:161`     |

##### `include`

|  Change |     Delta |             % |              Time | Count |              Mean |               Max | Attribute      | Value                                                                                                                    |
| ------: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | -------------- | ------------------------------------------------------------------------------------------------------------------------ |
|     new | +283.03ms |  0.0% → 75.6% |     0ms → 283.0ms | 0 → 1 |     0ms → 283.0ms |     0ms → 283.0ms | `location`     | `/src/curl/CMakeLists.txt:1881`                                                                                          |
| removed | -278.92ms |  77.9% → 0.0% |     278.9ms → 0ms | 1 → 0 |     278.9ms → 0ms |     278.9ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1828`                                                                                          |
|     new |  +15.46ms |   0.0% → 4.1% |      0ms → 15.5ms | 0 → 1 |      0ms → 15.5ms |      0ms → 15.5ms | `location`     | `/src/curl/CMakeLists.txt:2504`                                                                                          |
| removed |  -11.77ms |   3.3% → 0.0% |      11.8ms → 0ms | 1 → 0 |      11.8ms → 0ms |      11.8ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:2473`                                                                                          |
|     new |   +6.67ms |   0.0% → 1.8% |       0ms → 6.7ms | 0 → 1 |       0ms → 6.7ms |       0ms → 6.7ms | `location`     | `/src/curl/CMakeLists.txt:1970`                                                                                          |
|   +1.5% |   +4.11ms | 77.9% → 75.6% | 278.9ms → 283.0ms |     1 | 278.9ms → 283.0ms | 278.9ms → 283.0ms | `functionArgs` | `CMake/OtherTests.cmake`                                                                                                 |
|  +31.3% |   +3.68ms |   3.3% → 4.1% |   11.8ms → 15.5ms |     1 |   11.8ms → 15.5ms |   11.8ms → 15.5ms | `functionArgs` | `CPack`                                                                                                                  |
|  +16.9% |   +3.30ms |   5.4% → 6.1% |   19.5ms → 22.8ms |    17 |     1.1ms → 1.3ms |     1.5ms → 2.6ms | `functionArgs` | `FindPackageHandleStandardArgs`                                                                                          |
|  +83.6% |   +3.24ms |   1.1% → 1.9% |     3.9ms → 7.1ms |     1 |     3.9ms → 7.1ms |     3.9ms → 7.1ms | `functionArgs` | `Platform/Linker/${CMAKE_EFFECTIVE_SYSTEM_NAME}-${CMAKE_C_COMPILER_LINKER_ID}-C OPTIONAL RESULT_VARIABLE _INCLUDED_FILE` |
|  -62.8% |   -2.43ms |   1.1% → 0.4% |     3.9ms → 1.4ms |     1 |     3.9ms → 1.4ms |     3.9ms → 1.4ms | `functionArgs` | `Compiler/${CMAKE_C_COMPILER_ID}-C OPTIONAL`                                                                             |

##### `curl_dependency_option`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Attribute      | Value                           |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------- | ------------------------------- |
|     new | +17.70ms |  0.0% → 38.7% |    0ms → 17.7ms | 0 → 1 |    0ms → 17.7ms |    0ms → 17.7ms | `location`     | `/src/curl/CMakeLists.txt:1032` |
|     new | +14.48ms |  0.0% → 31.7% |    0ms → 14.5ms | 0 → 1 |    0ms → 14.5ms |    0ms → 14.5ms | `location`     | `/src/curl/CMakeLists.txt:1025` |
|     new | +13.54ms |  0.0% → 29.6% |    0ms → 13.5ms | 0 → 1 |    0ms → 13.5ms |    0ms → 13.5ms | `location`     | `/src/curl/CMakeLists.txt:1016` |
| removed | -12.50ms |  40.1% → 0.0% |    12.5ms → 0ms | 1 → 0 |    12.5ms → 0ms |    12.5ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:975`  |
| removed | -10.85ms |  34.8% → 0.0% |    10.8ms → 0ms | 1 → 0 |    10.8ms → 0ms |    10.8ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:982`  |
|  +63.2% |  +6.86ms | 34.8% → 38.7% | 10.8ms → 17.7ms |     1 | 10.8ms → 17.7ms | 10.8ms → 17.7ms | `functionArgs` | `CURL_ZSTD Zstd zstd`           |
|  +73.0% |  +5.72ms | 25.1% → 29.6% |  7.8ms → 13.5ms |     1 |  7.8ms → 13.5ms |  7.8ms → 13.5ms | `functionArgs` | `CURL_ZLIB ZLIB ZLIB`           |
|  +15.8% |  +1.97ms | 40.1% → 31.7% | 12.5ms → 14.5ms |     1 | 12.5ms → 14.5ms | 12.5ms → 14.5ms | `functionArgs` | `CURL_BROTLI Brotli brotli`     |

##### `check_function_exists`

|  Change |    Delta |           % |            Time | Count |            Mean |             Max | Attribute      | Value                                  |
| ------: | -------: | ----------: | --------------: | ----: | --------------: | --------------: | -------------- | -------------------------------------- |
|     new | +99.56ms | 0.0% → 5.7% |    0ms → 99.6ms | 0 → 1 |    0ms → 99.6ms |    0ms → 99.6ms | `location`     | `/src/curl/CMakeLists.txt:1729`        |
|     new | +95.58ms | 0.0% → 5.5% |    0ms → 95.6ms | 0 → 1 |    0ms → 95.6ms |    0ms → 95.6ms | `location`     | `/src/curl/CMakeLists.txt:1731`        |
| removed | -95.27ms | 5.5% → 0.0% |    95.3ms → 0ms | 1 → 0 |    95.3ms → 0ms |    95.3ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1664`        |
|     new | +94.86ms | 0.0% → 5.5% |    0ms → 94.9ms | 0 → 1 |    0ms → 94.9ms |    0ms → 94.9ms | `location`     | `/src/curl/CMakeLists.txt:1693`        |
| removed | -91.01ms | 5.3% → 0.0% |    91.0ms → 0ms | 1 → 0 |    91.0ms → 0ms |    91.0ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1640`        |
| removed | -68.18ms | 4.0% → 0.0% |    68.2ms → 0ms | 1 → 0 |    68.2ms → 0ms |    68.2ms → 0ms | `functionArgs` | `memset_explicit HAVE_MEMSET_EXPLICIT` |
|  +99.4% | +47.64ms | 2.8% → 5.5% | 47.9ms → 95.6ms |     1 | 47.9ms → 95.6ms | 47.9ms → 95.6ms | `functionArgs` | `if_nametoindex HAVE_IF_NAMETOINDEX`   |
|  +77.7% | +43.54ms | 3.2% → 5.7% | 56.0ms → 99.6ms |     1 | 56.0ms → 99.6ms | 56.0ms → 99.6ms | `functionArgs` | `fchmod HAVE_FCHMOD`                   |
|  -41.2% | -37.49ms | 5.3% → 3.1% | 91.0ms → 53.5ms |     1 | 91.0ms → 53.5ms | 91.0ms → 53.5ms | `functionArgs` | `getpass_r HAVE_GETPASS_R`             |
|  +45.1% | +28.00ms | 3.6% → 5.2% | 62.1ms → 90.1ms |     1 | 62.1ms → 90.1ms | 62.1ms → 90.1ms | `functionArgs` | `realpath HAVE_REALPATH`               |

##### `if`

|  Change |   Delta |           % |          Time |     Count |           Mean |            Max | Attribute      | Value                                                                        |
| ------: | ------: | ----------: | ------------: | --------: | -------------: | -------------: | -------------- | ---------------------------------------------------------------------------- |
|  +23.3% | +0.73ms | 6.3% → 6.7% | 3.1ms → 3.9ms |       528 |  5.9µs → 7.3µs |  0.1ms → 0.5ms | `functionArgs` | `_file_count GREATER_EQUAL _files_per_batch OR _file STREQUAL _EOL_`         |
|  -87.6% | -0.65ms | 1.5% → 0.2% | 0.7ms → 0.1ms |        17 | 43.9µs → 5.5µs | 0.7ms → 13.0µs | `functionArgs` | `DEFINED ${FPHSA_VERSION_VAR}`                                               |
|  +89.3% | +0.52ms | 1.2% → 1.9% | 0.6ms → 1.1ms |   74 → 75 | 7.9µs → 14.8µs |  0.2ms → 0.4ms | `functionArgs` | `CMAKE_C_COMPILER_LOADED`                                                    |
|  +78.9% | +0.49ms | 1.3% → 1.9% | 0.6ms → 1.1ms | 117 → 116 |  5.3µs → 9.6µs | 35.0µs → 0.3ms | `functionArgs` | `CMAKE_REQUIRED_INCLUDES`                                                    |
|  +32.1% | +0.47ms | 2.9% → 3.3% | 1.5ms → 1.9ms | 236 → 234 |  6.1µs → 8.2µs | 25.0µs → 0.1ms | `functionArgs` | `NOT CMAKE_REQUIRED_QUIET`                                                   |
|  +23.3% | +0.73ms | 6.3% → 6.7% | 3.1ms → 3.9ms |       528 |  5.9µs → 7.3µs |  0.1ms → 0.5ms | `location`     | `/src/curl/docs/libcurl/CMakeLists.txt:42`                                   |
|  -87.6% | -0.65ms | 1.5% → 0.2% | 0.7ms → 0.1ms |        17 | 43.9µs → 5.5µs | 0.7ms → 13.0µs | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPackageHandleStandardArgs.cmake:621` |
|     new | +0.49ms | 0.0% → 0.9% |   0ms → 0.5ms |    0 → 66 |    0ms → 7.5µs |    0ms → 0.1ms | `location`     | `/src/curl/CMakeLists.txt:2011`                                              |
|  +78.9% | +0.49ms | 1.3% → 1.9% | 0.6ms → 1.1ms | 117 → 116 |  5.3µs → 9.6µs | 35.0µs → 0.3ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/Internal/CheckCommon.cmake:46`           |
| +184.7% | +0.41ms | 0.4% → 1.1% | 0.2ms → 0.6ms |   34 → 35 | 6.5µs → 18.1µs | 42.0µs → 0.4ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:97`              |

##### `curl_transform_makefile_inc`

|  Change |   Delta |             % |           Time | Count |          Mean |           Max | Attribute      | Value                                                               |
| ------: | ------: | ------------: | -------------: | ----: | ------------: | ------------: | -------------- | ------------------------------------------------------------------- |
| +134.1% | +7.49ms | 94.9% → 96.1% | 5.6ms → 13.1ms |    12 | 0.5ms → 1.1ms | 1.0ms → 2.9ms | `functionArgs` | `Makefile.inc ${CMAKE_CURRENT_BINARY_DIR}/Makefile.inc.cmake`       |
|  +74.8% | +0.23ms |   5.1% → 3.9% |  0.3ms → 0.5ms |     1 | 0.3ms → 0.5ms | 0.3ms → 0.5ms | `functionArgs` | `Makefile.soname ${CMAKE_CURRENT_BINARY_DIR}/Makefile.soname.cmake` |
| +390.6% | +2.29ms |  9.9% → 21.1% |  0.6ms → 2.9ms |     1 | 0.6ms → 2.9ms | 0.6ms → 2.9ms | `location`     | `/src/curl/tests/libtest/CMakeLists.txt:26`                         |
| +453.9% | +1.63ms |  6.1% → 14.6% |  0.4ms → 2.0ms |     1 | 0.4ms → 2.0ms | 0.4ms → 2.0ms | `location`     | `/src/curl/tests/server/CMakeLists.txt:26`                          |
| +112.5% | +1.09ms | 16.4% → 15.1% |  1.0ms → 2.1ms |     1 | 1.0ms → 2.1ms | 1.0ms → 2.1ms | `location`     | `/src/curl/docs/libcurl/opts/CMakeLists.txt:25`                     |
| +113.7% | +0.89ms | 13.3% → 12.3% |  0.8ms → 1.7ms |     1 | 0.8ms → 1.7ms | 0.8ms → 1.7ms | `location`     | `/src/curl/lib/CMakeLists.txt:32`                                   |
| +123.6% | +0.43ms |   6.0% → 5.8% |  0.4ms → 0.8ms |     1 | 0.4ms → 0.8ms | 0.4ms → 0.8ms | `location`     | `/src/curl/docs/libcurl/CMakeLists.txt:25`                          |

##### `check_type_size`

|  Change |     Delta |             % |              Time | Count |              Mean |               Max | Attribute      | Value                                |
| ------: | --------: | ------------: | ----------------: | ----: | ----------------: | ----------------: | -------------- | ------------------------------------ |
|     new | +206.49ms |  0.0% → 21.5% |     0ms → 206.5ms | 0 → 1 |     0ms → 206.5ms |     0ms → 206.5ms | `location`     | `/src/curl/CMakeLists.txt:1638`      |
| removed | -193.19ms |  20.2% → 0.0% |     193.2ms → 0ms | 1 → 0 |     193.2ms → 0ms |     193.2ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1587`      |
|     new | +102.99ms |  0.0% → 10.7% |     0ms → 103.0ms | 0 → 1 |     0ms → 103.0ms |     0ms → 103.0ms | `location`     | `/src/curl/CMakeLists.txt:1766`      |
| removed |  -96.68ms |  10.1% → 0.0% |      96.7ms → 0ms | 1 → 0 |      96.7ms → 0ms |      96.7ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1713`      |
|     new |  +92.10ms |   0.0% → 9.6% |      0ms → 92.1ms | 0 → 1 |      0ms → 92.1ms |      0ms → 92.1ms | `location`     | `/src/curl/CMakeLists.txt:1845`      |
|  +51.8% |  +31.42ms |   6.4% → 9.6% |   60.7ms → 92.1ms |     1 |   60.7ms → 92.1ms |   60.7ms → 92.1ms | `functionArgs` | `curl_socket_t SIZEOF_CURL_SOCKET_T` |
|  -27.7% |  -19.31ms |   7.3% → 5.2% |   69.7ms → 50.4ms |     1 |   69.7ms → 50.4ms |   69.7ms → 50.4ms | `functionArgs` | `int SIZEOF_INT`                     |
|  -39.4% |  -16.55ms |   4.4% → 2.6% |   42.0ms → 25.5ms |     1 |   42.0ms → 25.5ms |   42.0ms → 25.5ms | `functionArgs` | `__int64 SIZEOF___INT64`             |
|  -17.6% |  -14.58ms |   8.7% → 7.1% |   83.0ms → 68.4ms |     1 |   83.0ms → 68.4ms |   83.0ms → 68.4ms | `functionArgs` | `off_t SIZEOF_OFF_T`                 |
|   +6.9% |  +13.31ms | 20.2% → 21.5% | 193.2ms → 206.5ms |     1 | 193.2ms → 206.5ms | 193.2ms → 206.5ms | `functionArgs` | `size_t SIZEOF_SIZE_T`               |

##### `set`

|    Change |   Delta |            % |           Time |     Count |           Mean |            Max | Attribute      | Value                                                                                                 |
| --------: | ------: | -----------: | -------------: | --------: | -------------: | -------------: | -------------- | ----------------------------------------------------------------------------------------------------- |
|  +4816.7% | +0.58ms | <0.1% → 1.6% | 12.0µs → 0.6ms |         3 |  4.0µs → 0.2ms |  4.0µs → 0.6ms | `functionArgs` | `FIRST_H first.h`                                                                                     |
|   +100.2% | +0.48ms |  1.5% → 2.6% |  0.5ms → 1.0ms |       112 |  4.3µs → 8.5µs |  8.0µs → 0.4ms | `functionArgs` | `value ${${var}}`                                                                                     |
|    -98.8% | -0.40ms | 1.3% → <0.1% |  0.4ms → 5.0µs |         1 |  0.4ms → 5.0µs |  0.4ms → 5.0µs | `functionArgs` | `CMAKE_${lang}_COMPILER_CLANG_RESOURCE_DIR ${CMAKE_${lang}_COMPILER_CLANG_RESOURCE_DIR} PARENT_SCOPE` |
|    +74.6% | +0.30ms |  1.3% → 1.9% |  0.4ms → 0.7ms |   69 → 71 | 5.9µs → 10.0µs | 13.0µs → 0.1ms | `functionArgs` | `_tc_config DEBUG`                                                                                    |
|   +140.0% | +0.26ms |  0.6% → 1.2% |  0.2ms → 0.4ms |   34 → 35 | 5.4µs → 12.7µs | 24.0µs → 0.3ms | `functionArgs` | `_CSE_INCLUDE_DIRECTORIES`                                                                            |
| +14450.0% | +0.58ms | <0.1% → 1.6% |  4.0µs → 0.6ms |         1 |  4.0µs → 0.6ms |  4.0µs → 0.6ms | `location`     | `/src/curl/build/tests/server/Makefile.inc.cmake:30`                                                  |
|   +100.2% | +0.48ms |  1.5% → 2.6% |  0.5ms → 1.0ms |       112 |  4.3µs → 8.5µs |  8.0µs → 0.4ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CPack.cmake:580`                                                  |
|    +87.0% | +0.44ms |  1.6% → 2.6% |  0.5ms → 0.9ms | 115 → 114 |  4.4µs → 8.3µs | 24.0µs → 0.3ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/Internal/CheckCommon.cmake:58`                                    |
|    +80.9% | +0.41ms |  1.7% → 2.5% |  0.5ms → 0.9ms | 118 → 117 |  4.3µs → 7.9µs | 19.0µs → 0.2ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/Internal/CheckCommon.cmake:69`                                    |
|    -98.8% | -0.40ms | 1.3% → <0.1% |  0.4ms → 5.0µs |         1 |  0.4ms → 5.0µs |  0.4ms → 5.0µs | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeDetermineCompilerId.cmake:530`                               |

##### `execute_process`

|  Change |   Delta |             % |            Time | Count |            Mean |             Max | Attribute      | Value                                                                                                                                                                                                                                                                                                                                                 |
| ------: | ------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -46.2% | -5.99ms |  12.9% → 6.7% |  13.0ms → 7.0ms |     9 |   1.4ms → 0.8ms |   4.1ms → 1.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:593`                                                                                                                                                                                                                                                                                          |
|  +62.2% | +5.93ms |  9.5% → 14.8% |  9.5ms → 15.5ms |    10 |   1.0ms → 1.5ms |   1.3ms → 3.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:1226`                                                                                                                                                                                                                                                                                         |
| +134.6% | +5.34ms |   4.0% → 8.9% |   4.0ms → 9.3ms |     1 |   4.0ms → 9.3ms |   4.0ms → 9.3ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPerl.cmake:103`                                                                                                                                                                                                                                                                                               |
| +411.5% | +4.91ms |   1.2% → 5.8% |   1.2ms → 6.1ms |     1 |   1.2ms → 6.1ms |   1.2ms → 6.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/Internal/CMakeDetermineLinkerId.cmake:28`                                                                                                                                                                                                                                                                         |
|   -9.0% | -3.15ms | 34.7% → 30.3% | 34.9ms → 31.7ms |     1 | 34.9ms → 31.7ms | 34.9ms → 31.7ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeDetermineCompilerId.cmake:983`                                                                                                                                                                                                                                                                               |
|  +62.2% | +5.93ms |  9.5% → 14.8% |  9.5ms → 15.5ms |    10 |   1.0ms → 1.5ms |   1.3ms → 3.1ms | `functionArgs` | `COMMAND ${PKG_CONFIG_EXECUTABLE} ${PKG_CONFIG_ARGN} ${_pkg_check_modules_exist_query} OUTPUT_VARIABLE _pkgconfig_module_version RESULT_VARIABLE _pkgconfig_retval ERROR_VARIABLE _pkgconfig_error OUTPUT_STRIP_TRAILING_WHITESPACE ERROR_STRIP_TRAILING_WHITESPACE`                                                                                  |
| +134.6% | +5.34ms |   4.0% → 8.9% |   4.0ms → 9.3ms |     1 |   4.0ms → 9.3ms |   4.0ms → 9.3ms | `functionArgs` | `COMMAND ${PERL_EXECUTABLE} -V:version OUTPUT_VARIABLE PERL_VERSION_OUTPUT_VARIABLE RESULT_VARIABLE PERL_VERSION_RESULT_VARIABLE ERROR_QUIET OUTPUT_STRIP_TRAILING_WHITESPACE`                                                                                                                                                                        |
| +411.5% | +4.91ms |   1.2% → 5.8% |   1.2ms → 6.1ms |     1 |   1.2ms → 6.1ms |   1.2ms → 6.1ms | `functionArgs` | `COMMAND ${linker} ${flags} OUTPUT_VARIABLE linker_desc ERROR_VARIABLE linker_desc OUTPUT_STRIP_TRAILING_WHITESPACE ERROR_STRIP_TRAILING_WHITESPACE COMMAND_ERROR_IS_FATAL NONE RESULT_VARIABLE _res`                                                                                                                                                 |
|  -84.6% | -3.44ms |   4.0% → 0.6% |   4.1ms → 0.6ms |     1 |   4.1ms → 0.6ms |   4.1ms → 0.6ms | `functionArgs` | `COMMAND ${PKG_CONFIG_EXECUTABLE} ${PKG_CONFIG_ARGN} --variable=prefix openssl OUTPUT_VARIABLE _pkgconfig_invoke_result RESULT_VARIABLE _pkgconfig_failed OUTPUT_STRIP_TRAILING_WHITESPACE`                                                                                                                                                           |
|   -9.0% | -3.15ms | 34.7% → 30.3% | 34.9ms → 31.7ms |     1 | 34.9ms → 31.7ms | 34.9ms → 31.7ms | `functionArgs` | `COMMAND ${CMAKE_${lang}_COMPILER} ${CMAKE_${lang}_COMPILER_ID_ARG1} ${userflags} ${testflags} ${CMAKE_${lang}_COMPILER_ID_FLAGS_ALWAYS} ${src} WORKING_DIRECTORY ${CMAKE_${lang}_COMPILER_ID_DIR} OUTPUT_VARIABLE CMAKE_${lang}_COMPILER_ID_OUTPUT ERROR_VARIABLE CMAKE_${lang}_COMPILER_ID_OUTPUT RESULT_VARIABLE CMAKE_${lang}_COMPILER_ID_RESULT` |

##### `check_include_file`

|  Change |    Delta |           % |            Time | Count |            Mean |             Max | Attribute      | Value                            |
| ------: | -------: | ----------: | --------------: | ----: | --------------: | --------------: | -------------- | -------------------------------- |
| removed | -94.32ms | 6.5% → 0.0% |    94.3ms → 0ms | 1 → 0 |    94.3ms → 0ms |    94.3ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1540`  |
|     new | +91.91ms | 0.0% → 6.6% |    0ms → 91.9ms | 0 → 1 |    0ms → 91.9ms |    0ms → 91.9ms | `location`     | `/src/curl/CMakeLists.txt:1586`  |
| removed | -81.68ms | 5.6% → 0.0% |    81.7ms → 0ms | 1 → 0 |    81.7ms → 0ms |    81.7ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1534`  |
|     new | +78.53ms | 0.0% → 5.7% |    0ms → 78.5ms | 0 → 1 |    0ms → 78.5ms |    0ms → 78.5ms | `location`     | `/src/curl/CMakeLists.txt:1608`  |
| removed | -77.33ms | 5.3% → 0.0% |    77.3ms → 0ms | 1 → 0 |    77.3ms → 0ms |    77.3ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1536`  |
| removed | -72.58ms | 5.0% → 0.0% |    72.6ms → 0ms | 1 → 0 |    72.6ms → 0ms |    72.6ms → 0ms | `functionArgs` | `linux/tcp.h HAVE_LINUX_TCP_H`   |
| removed | -66.39ms | 4.6% → 0.0% |    66.4ms → 0ms | 1 → 0 |    66.4ms → 0ms |    66.4ms → 0ms | `functionArgs` | `netinet/ip.h HAVE_NETINET_IP_H` |
|  -68.0% | -45.61ms | 4.6% → 1.5% | 67.0ms → 21.4ms |     1 | 67.0ms → 21.4ms | 67.0ms → 21.4ms | `functionArgs` | `sys/sockio.h HAVE_SYS_SOCKIO_H` |
|  -46.8% | -44.16ms | 6.5% → 3.6% | 94.3ms → 50.2ms |     1 | 94.3ms → 50.2ms | 94.3ms → 50.2ms | `functionArgs` | `sys/un.h HAVE_SYS_UN_H`         |
|  +51.3% | +33.19ms | 4.5% → 7.1% | 64.7ms → 97.9ms |    12 |   5.4ms → 8.2ms | 64.4ms → 97.5ms | `functionArgs` | `stdint.h HAVE_STDINT_H`         |

##### `__check_symbol_exists_impl`

|  Change |     Delta |           % |          Time |   Count |            Mean |              Max | Attribute      | Value                                                                                                                                                                                                                                |
| ------: | --------: | ----------: | ------------: | ------: | --------------: | ---------------: | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| removed | -132.36ms | 5.7% → 0.0% | 132.4ms → 0ms |   1 → 0 |   132.4ms → 0ms |    132.4ms → 0ms | `functionArgs` | `CheckSymbolExists.c freeaddrinfo sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/tcp.h;netinet/udp.h;unistd.h HAVE_FREEADDRINFO`                              |
| removed | -101.17ms | 4.3% → 0.0% | 101.2ms → 0ms |   1 → 0 |   101.2ms → 0ms |    101.2ms → 0ms | `functionArgs` | `CheckSymbolExists.c getifaddrs sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/tcp.h;netinet/udp.h;unistd.h;stdlib.h HAVE_GETIFADDRS`                         |
| removed | -100.21ms | 4.3% → 0.0% | 100.2ms → 0ms |   1 → 0 |   100.2ms → 0ms |    100.2ms → 0ms | `functionArgs` | `CheckSymbolExists.c getaddrinfo sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/tcp.h;netinet/udp.h;unistd.h;stdlib.h;string.h HAVE_GETADDRINFO`              |
|     new |  +97.91ms | 0.0% → 4.3% |  0ms → 97.9ms |   0 → 1 |    0ms → 97.9ms |     0ms → 97.9ms | `functionArgs` | `CheckSymbolExists.c getaddrinfo sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/ip.h;netinet/tcp.h;netinet/udp.h;unistd.h;stdlib.h;string.h HAVE_GETADDRINFO` |
| removed |  -91.67ms | 3.9% → 0.0% |  91.7ms → 0ms |   1 → 0 |    91.7ms → 0ms |     91.7ms → 0ms | `functionArgs` | `CheckSymbolExists.c gethostname sys/socket.h;sys/time.h;sys/select.h;sys/types.h;arpa/inet.h;ifaddrs.h;libgen.h;net/if.h;netdb.h;netinet/in.h;netinet/tcp.h;netinet/udp.h;unistd.h HAVE_GETHOSTNAME`                                |
|   -1.9% |  -45.26ms |      100.0% | 2.33s → 2.29s | 34 → 35 | 68.7ms → 65.4ms | 132.4ms → 98.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:99`                                                                                                                                                                      |

##### `check_symbol_exists`

|  Change |     Delta |           % |             Time | Count |             Mean |              Max | Attribute      | Value                                                  |
| ------: | --------: | ----------: | ---------------: | ----: | ---------------: | ---------------: | -------------- | ------------------------------------------------------ |
| removed | -132.69ms | 5.7% → 0.0% |    132.7ms → 0ms | 1 → 0 |    132.7ms → 0ms |    132.7ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1657`                        |
| removed | -101.45ms | 4.3% → 0.0% |    101.4ms → 0ms | 1 → 0 |    101.4ms → 0ms |    101.4ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1656`                        |
| removed | -100.43ms | 4.3% → 0.0% |    100.4ms → 0ms | 1 → 0 |    100.4ms → 0ms |    100.4ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1655`                        |
|     new |  +98.33ms | 0.0% → 4.3% |     0ms → 98.3ms | 0 → 1 |     0ms → 98.3ms |     0ms → 98.3ms | `location`     | `/src/curl/CMakeLists.txt:1072`                        |
|     new |  +98.11ms | 0.0% → 4.3% |     0ms → 98.1ms | 0 → 1 |     0ms → 98.1ms |     0ms → 98.1ms | `location`     | `/src/curl/CMakeLists.txt:1706`                        |
|     new |  +82.88ms | 0.0% → 3.6% |     0ms → 82.9ms | 0 → 1 |     0ms → 82.9ms |     0ms → 82.9ms | `functionArgs` | `explicit_bzero string.h HAVE_EXPLICIT_BZERO`          |
|  -45.1% |  -59.81ms | 5.7% → 3.2% | 132.7ms → 72.9ms |     1 | 132.7ms → 72.9ms | 132.7ms → 72.9ms | `functionArgs` | `freeaddrinfo ${CURL_INCLUDES} HAVE_FREEADDRINFO`      |
|  -34.1% |  -28.77ms | 3.6% → 2.4% |  84.3ms → 55.6ms |     1 |  84.3ms → 55.6ms |  84.3ms → 55.6ms | `functionArgs` | `gethostbyname_r netdb.h HAVE_GETHOSTBYNAME_R`         |
|  -27.8% |  -28.19ms | 4.3% → 3.2% | 101.4ms → 73.3ms |     1 | 101.4ms → 73.3ms | 101.4ms → 73.3ms | `functionArgs` | `getifaddrs ${CURL_INCLUDES};stdlib.h HAVE_GETIFADDRS` |
|  +46.7% |  +26.17ms | 2.4% → 3.6% |  56.1ms → 82.2ms |     1 |  56.1ms → 82.2ms |  56.1ms → 82.2ms | `functionArgs` | `alarm unistd.h HAVE_ALARM`                            |

##### `__check_type_size_impl`

| Change |    Delta |      % |              Time | Count |            Mean |              Max | Attribute      | Value                                                                                                                                      |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | ---------------: | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
|  -3.0% | -24.83ms | 100.0% | 829.7ms → 804.9ms |    12 | 69.1ms → 67.1ms | 96.4ms → 102.1ms | `functionArgs` | `${TYPE} ${VARIABLE} ${_CHECK_TYPE_SIZE_RESULT_VARIABLE} ${_map_file} ${_CHECK_TYPE_SIZE_BUILTIN_TYPES_ONLY} ${_CHECK_TYPE_SIZE_LANGUAGE}` |
|  -3.0% | -24.83ms | 100.0% | 829.7ms → 804.9ms |    12 | 69.1ms → 67.1ms | 96.4ms → 102.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckTypeSize.cmake:476`                                                                               |

##### `_pkgconfig_invoke`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Attribute      | Value                                                               |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | -------------- | ------------------------------------------------------------------- |
| -42.4% | -6.20ms | 100.0% | 14.6ms → 8.4ms |     9 | 1.6ms → 0.9ms | 4.3ms → 1.3ms | `functionArgs` | `${pkg} prefix result  --variable=${variable} ${defined_variables}` |
| -42.4% | -6.20ms | 100.0% | 14.6ms → 8.4ms |     9 | 1.6ms → 0.9ms | 4.3ms → 1.3ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:1363`       |

##### `pkg_get_variable`

| Change |    Delta |             % |          Time | Count |          Mean |           Max | Attribute      | Value                                                                  |
| -----: | -------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------- | ---------------------------------------------------------------------- |
| -44.1% |  -3.96ms | 40.0% → 30.4% | 9.0ms → 5.0ms |     3 | 3.0ms → 1.7ms | 4.9ms → 1.8ms | `functionArgs` | `${_pkg_check_prefix}_PREFIX ${_pkg_check_modules_pkg} prefix`         |
| -27.7% |  -1.97ms | 31.7% → 31.1% | 7.1ms → 5.1ms |     3 | 2.4ms → 1.7ms | 2.9ms → 1.9ms | `functionArgs` | `${_pkg_check_prefix}_LIBDIR ${_pkg_check_modules_pkg} libdir`         |
|  +0.4% | +23.00µs | 28.3% → 38.6% |         6.4ms |     3 |         2.1ms | 2.5ms → 3.1ms | `functionArgs` | `${_pkg_check_prefix}_INCLUDEDIR ${_pkg_check_modules_pkg} includedir` |
| -44.1% |  -3.96ms | 40.0% → 30.4% | 9.0ms → 5.0ms |     3 | 3.0ms → 1.7ms | 4.9ms → 1.8ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:1269`          |
| -27.7% |  -1.97ms | 31.7% → 31.1% | 7.1ms → 5.1ms |     3 | 2.4ms → 1.7ms | 2.9ms → 1.9ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:1271`          |
|  +0.4% | +23.00µs | 28.3% → 38.6% |         6.4ms |     3 |         2.1ms | 2.5ms → 3.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:1270`          |

##### `cmake_determine_compiler_id`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Attribute      | Value                                                                  |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | -------------- | ---------------------------------------------------------------------- |
|  -8.0% | -4.51ms | 100.0% | 56.0ms → 51.5ms |     1 | 56.0ms → 51.5ms | 56.0ms → 51.5ms | `functionArgs` | `C CFLAGS CMakeCCompilerId.c`                                          |
|  -8.0% | -4.51ms | 100.0% | 56.0ms → 51.5ms |     1 | 56.0ms → 51.5ms | 56.0ms → 51.5ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeDetermineCCompiler.cmake:122` |

##### `_pkgconfig_get_combined_flags`

| Change |   Delta |             % |            Time | Count |          Mean |           Max | Attribute      | Value                                                         |
| -----: | ------: | ------------: | --------------: | ----: | ------------: | ------------: | -------------- | ------------------------------------------------------------- |
| -17.6% | -3.74ms |        100.0% | 21.3ms → 17.6ms |     3 | 7.1ms → 5.9ms | 9.4ms → 6.7ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/FindPkgConfig.cmake:1283` |
| -31.7% | -2.99ms | 44.3% → 36.7% |   9.4ms → 6.5ms |     1 | 9.4ms → 6.5ms | 9.4ms → 6.5ms | `functionArgs` | `_libpsl ${_pkg_check_modules_packages}`                      |
| -11.3% | -0.86ms | 35.6% → 38.3% |   7.6ms → 6.7ms |     1 | 7.6ms → 6.7ms | 7.6ms → 6.7ms | `functionArgs` | `_nghttp2 ${_pkg_check_modules_packages}`                     |
|  +2.5% | +0.11ms | 20.1% → 25.0% |   4.3ms → 4.4ms |     1 | 4.3ms → 4.4ms | 4.3ms → 4.4ms | `functionArgs` | `_OPENSSL ${_pkg_check_modules_packages}`                     |

##### `__determine_compiler_id_test`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Attribute      | Value                                                                  |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | -------------- | ---------------------------------------------------------------------- |
|  -5.0% | -2.58ms | 100.0% | 51.4ms → 48.8ms |     1 | 51.4ms → 48.8ms | 51.4ms → 48.8ms | `functionArgs` | `testflags userflags`                                                  |
|  -5.0% | -2.58ms | 100.0% | 51.4ms → 48.8ms |     1 | 51.4ms → 48.8ms | 51.4ms → 48.8ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeDetermineCompilerId.cmake:64` |

##### `__compiler_gnu`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Attribute      | Value                                                       |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------- | ----------------------------------------------------------- |
| -83.3% | -2.39ms | 100.0% | 2.9ms → 0.5ms |     1 | 2.9ms → 0.5ms | 2.9ms → 0.5ms | `functionArgs` | `C`                                                         |
| -83.3% | -2.39ms | 100.0% | 2.9ms → 0.5ms |     1 | 2.9ms → 0.5ms | 2.9ms → 0.5ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/Compiler/GNU-C.cmake:2` |

##### `cmake_determine_compiler_id_build`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Attribute      | Value                                                                 |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | -------------- | --------------------------------------------------------------------- |
|  -4.8% | -2.26ms | 100.0% | 46.9ms → 44.6ms |     1 | 46.9ms → 44.6ms | 46.9ms → 44.6ms | `functionArgs` | `${lang} ${testflags} ${userflags} ${src}`                            |
|  -4.8% | -2.26ms | 100.0% | 46.9ms → 44.6ms |     1 | 46.9ms → 44.6ms | 46.9ms → 44.6ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeDetermineCompilerId.cmake:8` |

##### `check_library_exists`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Attribute      | Value                            |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------- | -------------------------------- |
| removed | -51.54ms | 100.0% → 0.0% |    51.5ms → 0ms | 1 → 0 |    51.5ms → 0ms |    51.5ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:667`   |
|     new | +49.77ms | 0.0% → 100.0% |    0ms → 49.8ms | 0 → 1 |    0ms → 49.8ms |    0ms → 49.8ms | `location`     | `/src/curl/CMakeLists.txt:678`   |
|   -3.4% |  -1.77ms |        100.0% | 51.5ms → 49.8ms |     1 | 51.5ms → 49.8ms | 51.5ms → 49.8ms | `functionArgs` | `socket connect  HAVE_LIBSOCKET` |

##### `add_library`

|  Change |    Delta |             % |          Time | Count |          Mean |           Max | Attribute      | Value                                                                                                      |
| ------: | -------: | ------------: | ------------: | ----: | ------------: | ------------: | -------------- | ---------------------------------------------------------------------------------------------------------- |
|  -91.3% |  -1.48ms |  60.4% → 8.8% | 1.6ms → 0.1ms |     1 | 1.6ms → 0.1ms | 1.6ms → 0.1ms | `functionArgs` | `curltool STATIC EXCLUDE_FROM_ALL ${CURL_CFILES} ${CURL_HFILES} ${_curlx_cfiles_lib} ${_curlx_hfiles_lib}` |
|  +65.0% |  +0.26ms | 14.7% → 41.0% | 0.4ms → 0.7ms |     1 | 0.4ms → 0.7ms | 0.4ms → 0.7ms | `functionArgs` | `curlu STATIC EXCLUDE_FROM_ALL ${HHEADERS} ${CSOURCES}`                                                    |
|  +62.4% |  +0.13ms |  7.6% → 20.7% | 0.2ms → 0.3ms |     1 | 0.2ms → 0.3ms | 0.2ms → 0.3ms | `functionArgs` | `${LIB_SHARED} SHARED ${LIB_SOURCE}`                                                                       |
|  -12.1% | -26.00µs |  8.0% → 11.9% |         0.2ms |     1 |         0.2ms |         0.2ms | `functionArgs` | `${_target_name} OBJECT EXCLUDE_FROM_ALL ${_all_src}`                                                      |
|  +20.0% | +10.00µs |   1.9% → 3.8% |         0.1ms |     1 |         0.1ms |         0.1ms | `functionArgs` | `CURL::OpenSSL_Crypto INTERFACE IMPORTED`                                                                  |
|  -91.3% |  -1.48ms |  60.4% → 8.8% | 1.6ms → 0.1ms |     1 | 1.6ms → 0.1ms | 1.6ms → 0.1ms | `location`     | `/src/curl/src/CMakeLists.txt:116`                                                                         |
|  +65.0% |  +0.26ms | 14.7% → 41.0% | 0.4ms → 0.7ms |     1 | 0.4ms → 0.7ms | 0.4ms → 0.7ms | `location`     | `/src/curl/lib/CMakeLists.txt:46`                                                                          |
|  +62.4% |  +0.13ms |  7.6% → 20.7% | 0.2ms → 0.3ms |     1 | 0.2ms → 0.3ms | 0.2ms → 0.3ms | `location`     | `/src/curl/lib/CMakeLists.txt:200`                                                                         |
|     new |  +0.06ms |   0.0% → 3.8% |   0ms → 0.1ms | 0 → 1 |   0ms → 0.1ms |   0ms → 0.1ms | `location`     | `/src/curl/CMakeLists.txt:1920`                                                                            |
| removed |  -0.05ms |   1.9% → 0.0% |   0.1ms → 0ms | 1 → 0 |   0.1ms → 0ms |   0.1ms → 0ms | `location`     | `/src/curl/CMakeLists.txt:1874`                                                                            |

##### `_cmake_find_compiler_sysroot`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Attribute      | Value                                                                  |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------- | ---------------------------------------------------------------------- |
| -54.8% | -0.85ms | 100.0% | 1.6ms → 0.7ms |     1 | 1.6ms → 0.7ms | 1.6ms → 0.7ms | `functionArgs` | `C`                                                                    |
| -54.8% | -0.85ms | 100.0% | 1.6ms → 0.7ms |     1 | 1.6ms → 0.7ms | 1.6ms → 0.7ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeDetermineCCompiler.cmake:124` |

##### `__check_symbol_exists_filter_flags`

| Change |   Delta |      % |          Time |   Count |          Mean |           Max | Attribute      | Value                                                           |
| -----: | ------: | -----: | ------------: | ------: | ------------: | ------------: | -------------- | --------------------------------------------------------------- |
|  -8.5% | -0.48ms | 100.0% | 5.6ms → 5.1ms | 34 → 35 | 0.2ms → 0.1ms | 1.6ms → 0.7ms | `functionArgs` | `C`                                                             |
|  -8.5% | -0.48ms | 100.0% | 5.6ms → 5.1ms | 34 → 35 | 0.2ms → 0.1ms | 1.6ms → 0.7ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckSymbolExists.cmake:98` |

##### `cmake_parse_implicit_link_info2`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Attribute      | Value                                                                                        |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | -------------- | -------------------------------------------------------------------------------------------- |
|  -2.2% | -0.33ms | 100.0% | 14.6ms → 14.3ms |     1 | 14.6ms → 14.3ms | 14.6ms → 14.3ms | `functionArgs` | `${OUTPUT} log ${CMAKE_${lang}_IMPLICIT_OBJECT_REGEX} ${compute_artifacts} LANGUAGE ${lang}` |
|  -2.2% | -0.33ms | 100.0% | 14.6ms → 14.3ms |     1 | 14.6ms → 14.3ms | 14.6ms → 14.3ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeDetermineCompilerABI.cmake:289`                     |

##### `cmake_determine_compiler_id_check`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Attribute      | Value                                                                  |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | -------------- | ---------------------------------------------------------------------- |
|  -7.4% | -0.32ms | 100.0% | 4.4ms → 4.1ms |     1 | 4.4ms → 4.1ms | 4.4ms → 4.1ms | `functionArgs` | `${lang} ${CMAKE_${lang}_COMPILER_ID_DIR}/${file} ${src}`              |
|  -7.4% | -0.32ms | 100.0% | 4.4ms → 4.1ms |     1 | 4.4ms → 4.1ms | 4.4ms → 4.1ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeDetermineCompilerId.cmake:13` |

##### `cmake_parse_implicit_include_line`

| Change |   Delta |      % |          Time | Count |  Mean |           Max | Attribute      | Value                                                                        |
| -----: | ------: | -----: | ------------: | ----: | ----: | ------------: | -------------- | ---------------------------------------------------------------------------- |
|  -5.8% | -0.21ms | 100.0% | 3.7ms → 3.5ms |    27 | 0.1ms | 0.3ms → 0.2ms | `functionArgs` | `${line} ${lang} implicit_dirs_tmp linelog state`                            |
|  -5.8% | -0.21ms | 100.0% | 3.7ms → 3.5ms |    27 | 0.1ms | 0.3ms → 0.2ms | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CMakeParseImplicitIncludeInfo.cmake:194` |

##### `include_guard`

| Change |    Delta |             % |           Time | Count |           Mean |             Max | Attribute      | Value                                                               |
| -----: | -------: | ------------: | -------------: | ----: | -------------: | --------------: | -------------- | ------------------------------------------------------------------- |
| -33.0% |  -0.21ms | 97.3% → 95.2% |  0.6ms → 0.4ms |    44 | 14.7µs → 9.8µs |  0.1ms → 36.0µs | `functionArgs` | `GLOBAL`                                                            |
| -68.3% |  -0.10ms |  21.4% → 9.9% | 0.1ms → 45.0µs |     9 | 15.8µs → 5.0µs |  42.0µs → 7.0µs | `location`     | `/opt/cmake/share/cmake-4.5/Modules/Internal/CheckCommon.cmake:9`   |
| -72.8% |  -0.08ms |  17.2% → 6.8% | 0.1ms → 31.0µs |     2 | 0.1ms → 15.5µs |  0.1ms → 22.0µs | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckStructHasMember.cmake:134` |
| -67.9% | -38.00µs |   8.4% → 4.0% | 0.1ms → 18.0µs |     2 | 28.0µs → 9.0µs | 44.0µs → 12.0µs | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckIncludeFileCXX.cmake:87`   |
| +92.1% | +35.00µs |  5.7% → 16.1% | 38.0µs → 0.1ms |     5 | 7.6µs → 14.6µs | 13.0µs → 35.0µs | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckCSourceCompiles.cmake:99`  |
| -77.1% | -27.00µs |   5.3% → 1.8% | 35.0µs → 8.0µs |     1 | 35.0µs → 8.0µs |  35.0µs → 8.0µs | `location`     | `/opt/cmake/share/cmake-4.5/Modules/CheckIncludeFiles.cmake:108`    |

##### `cmake_pop_check_state`

|  Change |   Delta |            % |        Time | Count |        Mean |         Max | Attribute  | Value                           |
| ------: | ------: | -----------: | ----------: | ----: | ----------: | ----------: | ---------- | ------------------------------- |
| removed | -0.29ms | 19.1% → 0.0% | 0.3ms → 0ms | 1 → 0 | 0.3ms → 0ms | 0.3ms → 0ms | `location` | `/src/curl/CMakeLists.txt:1793` |
| removed | -0.25ms | 16.5% → 0.0% | 0.3ms → 0ms | 1 → 0 | 0.3ms → 0ms | 0.3ms → 0ms | `location` | `/src/curl/CMakeLists.txt:1794` |
|     new | +0.24ms | 0.0% → 17.8% | 0ms → 0.2ms | 0 → 2 | 0ms → 0.1ms | 0ms → 0.1ms | `location` | `/src/curl/CMakeLists.txt:1074` |
| removed | -0.21ms | 13.7% → 0.0% | 0.2ms → 0ms | 2 → 0 | 0.1ms → 0ms | 0.1ms → 0ms | `location` | `/src/curl/CMakeLists.txt:1024` |
|     new | +0.21ms | 0.0% → 15.6% | 0ms → 0.2ms | 0 → 1 | 0ms → 0.2ms | 0ms → 0.2ms | `location` | `/src/curl/CMakeLists.txt:1769` |

#### Threads

Threads with the largest change in contribution to each span's total time.

##### `configure`

| Change |     Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | --------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
|  +4.1% | +384.13ms | 100.0% | 9.26s → 9.65s |     1 | 9.26s → 9.65s | 9.26s → 9.65s | `(unnamed)` |

##### `curl_internal_test`

| Change |     Delta |      % |          Time | Count |            Mean |              Max | Thread      |
| -----: | --------: | -----: | ------------: | ----: | --------------: | ---------------: | ----------- |
| +26.7% | +308.04ms | 100.0% | 1.15s → 1.46s |    23 | 50.1ms → 63.5ms | 84.7ms → 132.6ms | `(unnamed)` |

##### `try_compile`

| Change |     Delta |      % |          Time |     Count |            Mean |               Max | Thread      |
| -----: | --------: | -----: | ------------: | --------: | --------------: | ----------------: | ----------- |
|  +2.9% | +255.33ms | 100.0% | 8.68s → 8.93s | 141 → 140 | 61.6ms → 63.8ms | 131.3ms → 132.5ms | `(unnamed)` |

##### `generate`

| Change |     Delta |      % |              Time | Count |              Mean |               Max | Thread      |
| -----: | --------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ----------- |
| +62.1% | +233.46ms | 100.0% | 375.7ms → 609.2ms |     1 | 375.7ms → 609.2ms | 375.7ms → 609.2ms | `(unnamed)` |

##### `try_run`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
| +83.7% | +40.14ms | 100.0% | 47.9ms → 88.1ms |     1 | 47.9ms → 88.1ms | 47.9ms → 88.1ms | `(unnamed)` |

##### `cmake_check_source_runs`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
| +81.4% | +39.97ms | 100.0% | 49.1ms → 89.1ms |     1 | 49.1ms → 89.1ms | 49.1ms → 89.1ms | `(unnamed)` |

##### `check_c_source_runs`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
| +81.3% | +39.95ms | 100.0% | 49.2ms → 89.1ms |     1 | 49.2ms → 89.1ms | 49.2ms → 89.1ms | `(unnamed)` |

##### `cmake_determine_compiler_abi`

| Change |    Delta |      % |             Time | Count |             Mean |              Max | Thread      |
| -----: | -------: | -----: | ---------------: | ----: | ---------------: | ---------------: | ----------- |
| +50.6% | +39.68ms | 100.0% | 78.4ms → 118.1ms |     1 | 78.4ms → 118.1ms | 78.4ms → 118.1ms | `(unnamed)` |

##### `project`

| Change |    Delta |      % |              Time | Count |              Mean |               Max | Thread      |
| -----: | -------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ----------- |
| +23.9% | +38.98ms | 100.0% | 162.8ms → 201.8ms |     1 | 162.8ms → 201.8ms | 162.8ms → 201.8ms | `(unnamed)` |

##### `check_include_file_concat_curl`

| Change |    Delta |      % |              Time |   Count |            Mean |              Max | Thread      |
| -----: | -------: | -----: | ----------------: | ------: | --------------: | ---------------: | ----------- |
|  +4.9% | +36.58ms | 100.0% | 744.6ms → 781.2ms | 12 → 13 | 62.0ms → 60.1ms | 102.5ms → 82.1ms | `(unnamed)` |

##### `check_include_files`

| Change |    Delta |      % |              Time |   Count |            Mean |              Max | Thread      |
| -----: | -------: | -----: | ----------------: | ------: | --------------: | ---------------: | ----------- |
|  +4.9% | +36.56ms | 100.0% | 744.2ms → 780.7ms | 12 → 13 | 62.0ms → 60.1ms | 102.5ms → 82.1ms | `(unnamed)` |

##### `curl_openssl_check_exists`

| Change |    Delta |      % |              Time | Count |            Mean |             Max | Thread      |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | --------------: | ----------- |
| +24.2% | +36.29ms | 100.0% | 149.7ms → 186.0ms |     2 | 74.9ms → 93.0ms | 80.0ms → 98.7ms | `(unnamed)` |

##### `add_subdirectory`

| Change |    Delta |      % |              Time | Count |          Mean |             Max | Thread      |
| -----: | -------: | -----: | ----------------: | ----: | ------------: | --------------: | ----------- |
| +23.8% | +26.87ms | 100.0% | 112.8ms → 139.7ms |    16 | 7.1ms → 8.7ms | 49.1ms → 60.3ms | `(unnamed)` |

##### `cmake_check_source_compiles`

| Change |    Delta |      % |              Time | Count |            Mean |             Max | Thread      |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | --------------: | ----------- |
|  +6.1% | +25.67ms | 100.0% | 422.1ms → 447.8ms |     7 | 60.3ms → 64.0ms | 81.2ms → 78.9ms | `(unnamed)` |

##### `find_package`

| Change |    Delta |      % |              Time | Count |            Mean |             Max | Thread      |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | --------------: | ----------- |
| +11.6% | +25.50ms | 100.0% | 219.3ms → 244.8ms |    19 | 11.5ms → 12.9ms | 66.0ms → 70.0ms | `(unnamed)` |

##### `check_struct_has_member`

| Change |    Delta |      % |              Time | Count |            Mean |             Max | Thread      |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | --------------: | ----------- |
| +13.3% | +20.47ms | 100.0% | 154.3ms → 174.8ms |     3 | 51.4ms → 58.3ms | 56.6ms → 68.9ms | `(unnamed)` |

##### `check_source_compiles`

| Change |    Delta |      % |              Time | Count |            Mean |             Max | Thread      |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | --------------: | ----------- |
| +13.2% | +20.39ms | 100.0% | 154.0ms → 174.4ms |     3 | 51.3ms → 58.1ms | 56.5ms → 68.7ms | `(unnamed)` |

##### `include`

| Change |    Delta |      % |              Time | Count |          Mean |               Max | Thread      |
| -----: | -------: | -----: | ----------------: | ----: | ------------: | ----------------: | ----------- |
|  +4.5% | +16.10ms | 100.0% | 358.2ms → 374.4ms |   206 | 1.7ms → 1.8ms | 278.9ms → 283.0ms | `(unnamed)` |

##### `curl_dependency_option`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
| +46.6% | +14.54ms | 100.0% | 31.2ms → 45.7ms |     3 | 10.4ms → 15.2ms | 12.5ms → 17.7ms | `(unnamed)` |

##### `check_function_exists`

| Change |   Delta |      % |          Time |   Count |            Mean |             Max | Thread      |
| -----: | ------: | -----: | ------------: | ------: | --------------: | --------------: | ----------- |
|  +0.6% | +9.58ms | 100.0% | 1.73s → 1.74s | 25 → 24 | 69.0ms → 72.3ms | 95.3ms → 99.6ms | `(unnamed)` |

##### `libcurl_shared`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +46.5% | +1.16ms | 100.0% | 2.5ms → 3.7ms |   960 | 2.6µs → 3.8µs | 0.1ms → 0.5ms | `(unnamed)` |

##### `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

| Change |   Delta |      % |          Time | Count |            Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | --------------: | ------------: | ----------- |
| +43.0% | +1.04ms | 100.0% | 2.4ms → 3.4ms |   132 | 18.3µs → 26.1µs | 0.2ms → 0.5ms | `(unnamed)` |

##### `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|  Change |   Delta |      % |          Time | Count |           Mean |           Max | Thread      |
| ------: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ----------- |
| +194.5% | +0.98ms | 100.0% | 0.5ms → 1.5ms |   132 | 3.8µs → 11.3µs | 0.1ms → 0.5ms | `(unnamed)` |

##### `$<BOOL:>`

| Change |   Delta |      % |          Time | Count |            Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | --------------: | ------------: | ----------- |
| +42.0% | +0.65ms | 100.0% | 1.5ms → 2.2ms |   132 | 11.7µs → 16.6µs | 0.2ms → 0.5ms | `(unnamed)` |

##### `OpenSSL::Crypto`

|  Change |   Delta |      % |          Time | Count |          Mean |            Max | Thread      |
| ------: | ------: | -----: | ------------: | ----: | ------------: | -------------: | ----------- |
| +177.7% | +0.58ms | 100.0% | 0.3ms → 0.9ms |   119 | 2.7µs → 7.6µs | 15.0µs → 0.6ms | `(unnamed)` |

##### `Threads::Threads`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +19.7% | +0.53ms | 100.0% | 2.7ms → 3.2ms | 1,028 | 2.6µs → 3.1µs | 0.2ms → 0.4ms | `(unnamed)` |

##### `/src/curl/build/CMakeFiles/curl-ca-firefox`

|   Change |   Delta |      % |           Time | Count |          Mean |            Max | Thread      |
| -------: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ----------- |
| +2388.2% | +0.41ms | 100.0% | 17.0µs → 0.4ms |     2 | 8.5µs → 0.2ms | 13.0µs → 0.4ms | `(unnamed)` |

##### `BOOL`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +53.6% | +0.38ms | 100.0% | 0.7ms → 1.1ms |   132 | 5.3µs → 8.2µs | 0.2ms → 0.4ms | `(unnamed)` |

##### `$<BUILD_INTERFACE:/src/curl/include>`

| Change |   Delta |      % |          Time | Count |           Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ----------- |
| +22.3% | +0.29ms | 100.0% | 1.3ms → 1.6ms |   136 | 9.4µs → 11.5µs | 0.1ms → 0.2ms | `(unnamed)` |

##### `(unnamed)`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +12.1% | +0.26ms | 100.0% | 2.1ms → 2.4ms |   711 | 3.0µs → 3.4µs | 0.2ms → 0.3ms | `(unnamed)` |

##### `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | ----------- |
| +37.6% | +0.25ms | 100.0% | 0.7ms → 0.9ms |   136 | 4.9µs → 6.7µs | 35.0µs → 0.1ms | `(unnamed)` |

##### `$<INSTALL_INTERFACE:include>`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | ----------- |
| +35.8% | +0.16ms | 100.0% | 0.4ms → 0.6ms |   136 | 3.3µs → 4.5µs | 34.0µs → 0.1ms | `(unnamed)` |

##### `BUILD_INTERFACE`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | ----------- |
| +30.5% | +0.16ms | 100.0% | 0.5ms → 0.7ms |   136 | 3.8µs → 4.9µs | 32.0µs → 0.2ms | `(unnamed)` |

##### `TRUE`

| Change |   Delta |      % |          Time |     Count |          Mean |            Max | Thread      |
| -----: | ------: | -----: | ------------: | --------: | ------------: | -------------: | ----------- |
| +13.3% | +0.13ms | 100.0% | 1.0ms → 1.2ms | 469 → 471 | 2.2µs → 2.4µs | 17.0µs → 0.1ms | `(unnamed)` |

##### `CURL::nghttp2`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| +32.2% | +0.08ms | 100.0% | 0.2ms → 0.3ms |    95 | 2.5µs → 3.4µs | 9.0µs → 0.1ms | `(unnamed)` |

##### `/src/curl/build/tests/CMakeFiles/test-am`

|   Change |   Delta |      % |          Time | Count |           Mean |           Max | Thread      |
| -------: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ----------- |
| +1040.0% | +0.05ms | 100.0% | 5.0µs → 0.1ms |     2 | 2.5µs → 28.5µs | 3.0µs → 0.1ms | `(unnamed)` |

##### `if`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ----------- |
| +15.9% | +7.88ms | 100.0% | 49.6ms → 57.4ms | 7,664 | 6.5µs → 7.5µs | 0.7ms → 0.5ms | `(unnamed)` |

##### `curl_transform_makefile_inc`

|  Change |   Delta |      % |           Time | Count |          Mean |           Max | Thread      |
| ------: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ----------- |
| +131.0% | +7.72ms | 100.0% | 5.9ms → 13.6ms |    13 | 0.5ms → 1.0ms | 1.0ms → 2.9ms | `(unnamed)` |

##### `check_type_size`

| Change |   Delta |      % |              Time | Count |            Mean |               Max | Thread      |
| -----: | ------: | -----: | ----------------: | ----: | --------------: | ----------------: | ----------- |
|  +0.6% | +5.82ms | 100.0% | 955.5ms → 961.3ms |    12 | 79.6ms → 80.1ms | 193.2ms → 206.5ms | `(unnamed)` |

##### `set`

| Change |   Delta |      % |            Time |         Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | ------------: | ------------: | ------------: | ----------- |
| +18.8% | +5.77ms | 100.0% | 30.7ms → 36.5ms | 5,665 → 5,669 | 5.4µs → 6.4µs | 0.4ms → 0.6ms | `(unnamed)` |

##### `execute_process`

| Change |   Delta |      % |              Time | Count |          Mean |             Max | Thread      |
| -----: | ------: | -----: | ----------------: | ----: | ------------: | --------------: | ----------- |
|  +4.2% | +4.27ms | 100.0% | 100.4ms → 104.7ms |    49 | 2.0ms → 2.1ms | 34.9ms → 31.7ms | `(unnamed)` |

##### `check_include_file`

| Change |    Delta |      % |          Time |   Count |            Mean |             Max | Thread      |
| -----: | -------: | -----: | ------------: | ------: | --------------: | --------------: | ----------- |
|  -4.2% | -60.95ms | 100.0% | 1.45s → 1.39s | 60 → 58 | 24.1ms → 23.9ms | 94.3ms → 97.5ms | `(unnamed)` |

##### `__check_symbol_exists_impl`

| Change |    Delta |      % |          Time |   Count |            Mean |              Max | Thread      |
| -----: | -------: | -----: | ------------: | ------: | --------------: | ---------------: | ----------- |
|  -1.9% | -45.26ms | 100.0% | 2.33s → 2.29s | 34 → 35 | 68.7ms → 65.4ms | 132.4ms → 98.1ms | `(unnamed)` |

##### `check_symbol_exists`

| Change |    Delta |      % |          Time |   Count |            Mean |              Max | Thread      |
| -----: | -------: | -----: | ------------: | ------: | --------------: | ---------------: | ----------- |
|  -1.9% | -44.18ms | 100.0% | 2.34s → 2.30s | 34 → 35 | 68.9ms → 65.7ms | 132.7ms → 98.3ms | `(unnamed)` |

##### `__check_type_size_impl`

| Change |    Delta |      % |              Time | Count |            Mean |              Max | Thread      |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | ---------------: | ----------- |
|  -3.0% | -24.83ms | 100.0% | 829.7ms → 804.9ms |    12 | 69.1ms → 67.1ms | 96.4ms → 102.1ms | `(unnamed)` |

##### `_pkgconfig_invoke`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ----------- |
| -42.4% | -6.20ms | 100.0% | 14.6ms → 8.4ms |     9 | 1.6ms → 0.9ms | 4.3ms → 1.3ms | `(unnamed)` |

##### `pkg_get_variable`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ----------- |
| -26.3% | -5.90ms | 100.0% | 22.4ms → 16.5ms |     9 | 2.5ms → 1.8ms | 4.9ms → 3.1ms | `(unnamed)` |

##### `cmake_determine_compiler_id`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
|  -8.0% | -4.51ms | 100.0% | 56.0ms → 51.5ms |     1 | 56.0ms → 51.5ms | 56.0ms → 51.5ms | `(unnamed)` |

##### `_pkgconfig_get_combined_flags`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ----------- |
| -17.6% | -3.74ms | 100.0% | 21.3ms → 17.6ms |     3 | 7.1ms → 5.9ms | 9.4ms → 6.7ms | `(unnamed)` |

##### `__determine_compiler_id_test`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
|  -5.0% | -2.58ms | 100.0% | 51.4ms → 48.8ms |     1 | 51.4ms → 48.8ms | 51.4ms → 48.8ms | `(unnamed)` |

##### `__compiler_gnu`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -83.3% | -2.39ms | 100.0% | 2.9ms → 0.5ms |     1 | 2.9ms → 0.5ms | 2.9ms → 0.5ms | `(unnamed)` |

##### `cmake_determine_compiler_id_build`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
|  -4.8% | -2.26ms | 100.0% | 46.9ms → 44.6ms |     1 | 46.9ms → 44.6ms | 46.9ms → 44.6ms | `(unnamed)` |

##### `check_library_exists`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
|  -3.4% | -1.77ms | 100.0% | 51.5ms → 49.8ms |     1 | 51.5ms → 49.8ms | 51.5ms → 49.8ms | `(unnamed)` |

##### `add_library`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -40.8% | -1.09ms | 100.0% | 2.7ms → 1.6ms |    16 | 0.2ms → 0.1ms | 1.6ms → 0.7ms | `(unnamed)` |

##### `_cmake_find_compiler_sysroot`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -54.8% | -0.85ms | 100.0% | 1.6ms → 0.7ms |     1 | 1.6ms → 0.7ms | 1.6ms → 0.7ms | `(unnamed)` |

##### `__check_symbol_exists_filter_flags`

| Change |   Delta |      % |          Time |   Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ------: | ------------: | ------------: | ----------- |
|  -8.5% | -0.48ms | 100.0% | 5.6ms → 5.1ms | 34 → 35 | 0.2ms → 0.1ms | 1.6ms → 0.7ms | `(unnamed)` |

##### `cmake_parse_implicit_link_info2`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
|  -2.2% | -0.33ms | 100.0% | 14.6ms → 14.3ms |     1 | 14.6ms → 14.3ms | 14.6ms → 14.3ms | `(unnamed)` |

##### `cmake_determine_compiler_id_check`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
|  -7.4% | -0.32ms | 100.0% | 4.4ms → 4.1ms |     1 | 4.4ms → 4.1ms | 4.4ms → 4.1ms | `(unnamed)` |

##### `cmake_parse_implicit_include_line`

| Change |   Delta |      % |          Time | Count |  Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ----: | ------------: | ----------- |
|  -5.8% | -0.21ms | 100.0% | 3.7ms → 3.5ms |    27 | 0.1ms | 0.3ms → 0.2ms | `(unnamed)` |

##### `include_guard`

| Change |   Delta |      % |          Time | Count |           Mean |            Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | -------------: | -------------: | ----------- |
| -31.5% | -0.21ms | 100.0% | 0.7ms → 0.5ms |    47 | 14.1µs → 9.7µs | 0.1ms → 36.0µs | `(unnamed)` |

##### `cmake_pop_check_state`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -12.3% | -0.19ms | 100.0% | 1.5ms → 1.3ms |    10 | 0.2ms → 0.1ms | 0.3ms → 0.2ms | `(unnamed)` |

##### `/usr/include`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | ----------- |
| -34.6% | -0.12ms | 100.0% | 0.3ms → 0.2ms |    77 | 4.4µs → 2.8µs | 0.1ms → 17.0µs | `(unnamed)` |

##### `CURL::OpenSSL_Crypto`

| Change |    Delta |      % |  Time | Count |          Mean |            Max | Thread      |
| -----: | -------: | -----: | ----: | ----: | ------------: | -------------: | ----------- |
| -11.7% | -35.00µs | 100.0% | 0.3ms |    95 | 3.1µs → 2.8µs | 0.1ms → 42.0µs | `(unnamed)` |

##### `/src/curl/build/tests/certs/test-localhost.nn.pub.pem`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Thread      |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ----------- |
| -81.0% | -17.00µs | 100.0% | 21.0µs → 4.0µs |     2 | 10.5µs → 2.0µs | 19.0µs → 2.0µs | `(unnamed)` |

##### `/src/curl/build/tests/certs/test-client-cert.pub.pem`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Thread      |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ----------- |
| -80.0% | -16.00µs | 100.0% | 20.0µs → 4.0µs |     2 | 10.0µs → 2.0µs | 18.0µs → 2.0µs | `(unnamed)` |

##### `/src/curl/build/tests/CMakeFiles/test-nonflaky`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Thread      |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ----------- |
| -72.7% | -16.00µs | 100.0% | 22.0µs → 6.0µs |     2 | 11.0µs → 3.0µs | 19.0µs → 3.0µs | `(unnamed)` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_SSL_FALSESTART.3`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Thread      |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ----------- |
| -71.4% | -10.00µs | 100.0% | 14.0µs → 4.0µs |     2 | 7.0µs → 2.0µs | 12.0µs → 2.0µs | `(unnamed)` |

##### `CURL_STATICLIB;UNITTESTS`

| Change |   Delta |      % |           Time | Count |          Mean |            Max | Thread      |
| -----: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ----------- |
| -52.9% | -9.00µs | 100.0% | 17.0µs → 8.0µs |     2 | 8.5µs → 4.0µs | 14.0µs → 5.0µs | `(unnamed)` |

##### `/src/curl/build/tests/tunit/tunits.c`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ----------- |
| -54.5% | -6.00µs | 100.0% | 11.0µs → 5.0µs |     2 | 5.5µs → 2.5µs | 9.0µs → 3.0µs | `(unnamed)` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_INTERFACE.3`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ----------- |
| -60.0% | -6.00µs | 100.0% | 10.0µs → 4.0µs |     2 | 5.0µs → 2.0µs | 8.0µs → 2.0µs | `(unnamed)` |

##### `/src/curl/build/docs/libcurl/opts/CURLMOPT_SOCKETFUNCTION.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -55.6% | -5.00µs | 100.0% | 9.0µs → 4.0µs |     2 | 4.5µs → 2.0µs | 7.0µs → 2.0µs | `(unnamed)` |

##### `/src/curl/build/docs/libcurl/libcurl-symbols.3`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ----------- |
| -50.0% | -5.00µs | 100.0% | 10.0µs → 5.0µs |     2 | 5.0µs → 2.5µs | 8.0µs → 3.0µs | `(unnamed)` |

##### `curltool`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ----------- |
| -20.0% | -5.00µs | 100.0% | 25.0µs → 20.0µs |     9 | 2.8µs → 2.2µs | 5.0µs → 3.0µs | `(unnamed)` |

##### `/src/curl/build/docs/libcurl/opts/CURLINFO_STARTTRANSFER_TIME_T.3`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Thread      |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
| -17.2% | -5.00µs | 100.0% | 29.0µs → 24.0µs |     2 | 14.5µs → 12.0µs | 27.0µs → 22.0µs | `(unnamed)` |

##### `/src/curl/build/docs/libcurl/opts/CURLINFO_SPEED_DOWNLOAD_T.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -44.4% | -4.00µs | 100.0% | 9.0µs → 5.0µs |     2 | 4.5µs → 2.5µs | 7.0µs → 3.0µs | `(unnamed)` |

##### `/src/curl/build/docs/libcurl/opts/CURLINFO_TLS_SESSION.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `(unnamed)` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_EXPECT_100_TIMEOUT_MS.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `(unnamed)` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_PROXY_KEYPASSWD.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `(unnamed)` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_PROXY_SSL_VERIFYPEER.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `(unnamed)` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_RTSP_CLIENT_CSEQ.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ----------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `(unnamed)` |

##### `/src/curl/build/tests/certs/CMakeFiles/clean-certs`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Thread      |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ----------- |
| -36.4% | -4.00µs | 100.0% | 11.0µs → 7.0µs |     2 | 5.5µs → 3.5µs | 8.0µs → 4.0µs | `(unnamed)` |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `curl_internal_test`

| Change |     Delta |      % |          Time | Count |            Mean |              Max | Parent      |
| -----: | --------: | -----: | ------------: | ----: | --------------: | ---------------: | ----------- |
| +26.7% | +308.04ms | 100.0% | 1.15s → 1.46s |    23 | 50.1ms → 63.5ms | 84.7ms → 132.6ms | `configure` |

##### `try_compile`

| Change |     Delta |             % |              Time |   Count |            Mean |              Max | Parent                         |
| -----: | --------: | ------------: | ----------------: | ------: | --------------: | ---------------: | ------------------------------ |
| +26.7% | +307.25ms | 13.2% → 16.3% |     1.15s → 1.46s |      23 | 50.0ms → 63.3ms | 84.5ms → 132.5ms | `curl_internal_test`           |
|  -4.7% |  -67.65ms | 16.5% → 15.3% |     1.43s → 1.37s | 26 → 24 | 55.1ms → 56.9ms |  93.9ms → 96.4ms | `check_include_file`           |
|  -2.1% |  -48.53ms | 26.6% → 25.3% |     2.31s → 2.26s | 34 → 35 | 67.9ms → 64.6ms | 131.3ms → 97.6ms | `__check_symbol_exists_impl`   |
| +62.9% |  +34.31ms |   0.6% → 1.0% |   54.5ms → 88.8ms |       1 | 54.5ms → 88.8ms |  54.5ms → 88.8ms | `cmake_determine_compiler_abi` |
|  +4.6% |  +34.20ms |   8.5% → 8.6% | 736.1ms → 770.4ms | 12 → 13 | 61.3ms → 59.3ms | 101.9ms → 81.4ms | `check_include_files`          |

##### `try_run`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent                    |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ------------------------- |
| +83.7% | +40.14ms | 100.0% | 47.9ms → 88.1ms |     1 | 47.9ms → 88.1ms | 47.9ms → 88.1ms | `cmake_check_source_runs` |

##### `cmake_check_source_runs`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent                |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | --------------------- |
| +81.4% | +39.97ms | 100.0% | 49.1ms → 89.1ms |     1 | 49.1ms → 89.1ms | 49.1ms → 89.1ms | `check_c_source_runs` |

##### `check_c_source_runs`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent      |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
| +81.3% | +39.95ms | 100.0% | 49.2ms → 89.1ms |     1 | 49.2ms → 89.1ms | 49.2ms → 89.1ms | `configure` |

##### `cmake_determine_compiler_abi`

| Change |    Delta |      % |             Time | Count |             Mean |              Max | Parent    |
| -----: | -------: | -----: | ---------------: | ----: | ---------------: | ---------------: | --------- |
| +50.6% | +39.68ms | 100.0% | 78.4ms → 118.1ms |     1 | 78.4ms → 118.1ms | 78.4ms → 118.1ms | `project` |

##### `project`

| Change |    Delta |      % |              Time | Count |              Mean |               Max | Parent      |
| -----: | -------: | -----: | ----------------: | ----: | ----------------: | ----------------: | ----------- |
| +23.9% | +38.98ms | 100.0% | 162.8ms → 201.8ms |     1 | 162.8ms → 201.8ms | 162.8ms → 201.8ms | `configure` |

##### `check_include_file_concat_curl`

| Change |    Delta |      % |              Time |   Count |            Mean |              Max | Parent      |
| -----: | -------: | -----: | ----------------: | ------: | --------------: | ---------------: | ----------- |
|  +4.9% | +36.58ms | 100.0% | 744.6ms → 781.2ms | 12 → 13 | 62.0ms → 60.1ms | 102.5ms → 82.1ms | `configure` |

##### `check_include_files`

| Change |    Delta |      % |              Time |   Count |            Mean |              Max | Parent                           |
| -----: | -------: | -----: | ----------------: | ------: | --------------: | ---------------: | -------------------------------- |
|  +4.9% | +36.56ms | 100.0% | 744.2ms → 780.7ms | 12 → 13 | 62.0ms → 60.1ms | 102.5ms → 82.1ms | `check_include_file_concat_curl` |

##### `curl_openssl_check_exists`

| Change |    Delta |      % |              Time | Count |            Mean |             Max | Parent      |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | --------------: | ----------- |
| +24.2% | +36.29ms | 100.0% | 149.7ms → 186.0ms |     2 | 74.9ms → 93.0ms | 80.0ms → 98.7ms | `configure` |

##### `add_subdirectory`

| Change |    Delta |             % |              Time | Count |            Mean |             Max | Parent             |
| -----: | -------: | ------------: | ----------------: | ----: | --------------: | --------------: | ------------------ |
| +23.8% | +26.87ms |        100.0% | 112.8ms → 139.7ms |     6 | 18.8ms → 23.3ms | 49.1ms → 60.3ms | `configure`        |
| +28.6% | +16.93ms | 52.6% → 54.6% |   59.3ms → 76.2ms |    10 |   5.9ms → 7.6ms | 46.7ms → 56.3ms | `add_subdirectory` |

##### `cmake_check_source_compiles`

| Change |    Delta |             % |              Time | Count |            Mean |             Max | Parent                    |
| -----: | -------: | ------------: | ----------------: | ----: | --------------: | --------------: | ------------------------- |
| +13.4% | +20.65ms | 36.4% → 38.9% | 153.7ms → 174.3ms |     3 | 51.2ms → 58.1ms | 56.2ms → 68.7ms | `check_source_compiles`   |
|  +1.9% |  +5.01ms | 63.6% → 61.1% | 268.4ms → 273.4ms |     4 | 67.1ms → 68.4ms | 81.2ms → 78.9ms | `check_c_source_compiles` |

##### `find_package`

| Change |    Delta |             % |              Time | Count |            Mean |             Max | Parent                   |
| -----: | -------: | ------------: | ----------------: | ----: | --------------: | --------------: | ------------------------ |
| +46.0% | +14.23ms | 14.1% → 18.4% |   30.9ms → 45.1ms |     3 | 10.3ms → 15.0ms | 12.4ms → 17.3ms | `curl_dependency_option` |
|  +6.0% | +11.27ms | 85.9% → 81.6% | 188.4ms → 199.7ms |     8 | 23.6ms → 25.0ms | 66.0ms → 70.0ms | `configure`              |
| +11.8% |  +5.58ms | 21.5% → 21.6% |   47.2ms → 52.8ms |     8 |   5.9ms → 6.6ms |  10.9ms → 8.6ms | `find_package`           |

##### `check_struct_has_member`

| Change |    Delta |      % |              Time | Count |            Mean |             Max | Parent      |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | --------------: | ----------- |
| +13.3% | +20.47ms | 100.0% | 154.3ms → 174.8ms |     3 | 51.4ms → 58.3ms | 56.6ms → 68.9ms | `configure` |

##### `check_source_compiles`

| Change |    Delta |      % |              Time | Count |            Mean |             Max | Parent                    |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | --------------: | ------------------------- |
| +13.2% | +20.39ms | 100.0% | 154.0ms → 174.4ms |     3 | 51.3ms → 58.1ms | 56.5ms → 68.7ms | `check_struct_has_member` |

##### `include`

| Change |   Delta |             % |              Time | Count |            Mean |               Max | Parent         |
| -----: | ------: | ------------: | ----------------: | ----: | --------------: | ----------------: | -------------- |
|  +2.4% | +7.49ms | 87.2% → 85.5% | 312.4ms → 319.9ms |    21 | 14.9ms → 15.2ms | 278.9ms → 283.0ms | `configure`    |
| +20.7% | +4.06ms |   5.5% → 6.3% |   19.6ms → 23.7ms |    24 |   0.8ms → 1.0ms |     3.9ms → 7.1ms | `project`      |
| +25.9% | +3.63ms |   3.9% → 4.7% |   14.0ms → 17.6ms |    67 |   0.2ms → 0.3ms |     2.6ms → 2.3ms | `include`      |
| +16.0% | +3.29ms |   5.7% → 6.4% |   20.6ms → 23.9ms |    23 |   0.9ms → 1.0ms |     1.5ms → 2.6ms | `find_package` |
| +44.2% | +1.02ms |   0.6% → 0.9% |     2.3ms → 3.3ms |    45 |           0.1ms |             0.1ms | `_readfile`    |

##### `curl_dependency_option`

| Change |    Delta |      % |            Time | Count |            Mean |             Max | Parent      |
| -----: | -------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
| +46.6% | +14.54ms | 100.0% | 31.2ms → 45.7ms |     3 | 10.4ms → 15.2ms | 12.5ms → 17.7ms | `configure` |

##### `check_function_exists`

| Change |    Delta |             % |            Time |   Count |            Mean |             Max | Parent                      |
| -----: | -------: | ------------: | --------------: | ------: | --------------: | --------------: | --------------------------- |
| +25.6% | +17.76ms |   4.0% → 5.0% | 69.2ms → 87.0ms |       1 | 69.2ms → 87.0ms | 69.2ms → 87.0ms | `curl_openssl_check_exists` |
|  -0.5% |  -8.18ms | 96.0% → 95.0% |   1.66s → 1.65s | 24 → 23 | 69.0ms → 71.7ms | 95.3ms → 99.6ms | `configure`                 |

##### `libcurl_shared`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +46.5% | +1.16ms | 100.0% | 2.5ms → 3.7ms |   960 | 2.6µs → 3.8µs | 0.1ms → 0.5ms | `generate` |

##### `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

| Change |   Delta |      % |          Time | Count |            Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | --------------: | ------------: | ---------- |
| +43.0% | +1.04ms | 100.0% | 2.4ms → 3.4ms |   132 | 18.3µs → 26.1µs | 0.2ms → 0.5ms | `generate` |

##### `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

|  Change |   Delta |      % |          Time | Count |           Mean |           Max | Parent     |
| ------: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ---------- |
| +194.5% | +0.98ms | 100.0% | 0.5ms → 1.5ms |   132 | 3.8µs → 11.3µs | 0.1ms → 0.5ms | `generate` |

##### `$<BOOL:>`

| Change |   Delta |      % |          Time | Count |            Mean |           Max | Parent                            |
| -----: | ------: | -----: | ------------: | ----: | --------------: | ------------: | --------------------------------- |
| +42.0% | +0.65ms | 100.0% | 1.5ms → 2.2ms |   132 | 11.7µs → 16.6µs | 0.2ms → 0.5ms | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>` |

##### `OpenSSL::Crypto`

|  Change |    Delta |             % |           Time | Count |          Mean |            Max | Parent        |
| ------: | -------: | ------------: | -------------: | ----: | ------------: | -------------: | ------------- |
| +231.2% |  +0.60ms | 79.5% → 94.8% |  0.3ms → 0.9ms |    99 | 2.6µs → 8.7µs | 15.0µs → 0.6ms | `generate`    |
|  -29.9% | -20.00µs |  20.5% → 5.2% | 0.1ms → 47.0µs |    20 | 3.4µs → 2.4µs |  9.0µs → 3.0µs | `try_compile` |

##### `Threads::Threads`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +19.7% | +0.53ms | 100.0% | 2.7ms → 3.2ms | 1,028 | 2.6µs → 3.1µs | 0.2ms → 0.4ms | `generate` |

##### `/src/curl/build/CMakeFiles/curl-ca-firefox`

|   Change |   Delta |      % |           Time | Count |          Mean |            Max | Parent     |
| -------: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ---------- |
| +2388.2% | +0.41ms | 100.0% | 17.0µs → 0.4ms |     2 | 8.5µs → 0.2ms | 13.0µs → 0.4ms | `generate` |

##### `BOOL`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +53.6% | +0.38ms | 100.0% | 0.7ms → 1.1ms |   132 | 5.3µs → 8.2µs | 0.2ms → 0.4ms | `$<BOOL:>` |

##### `$<BUILD_INTERFACE:/src/curl/include>`

| Change |   Delta |      % |          Time | Count |           Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ---------- |
| +22.3% | +0.29ms | 100.0% | 1.3ms → 1.6ms |   136 | 9.4µs → 11.5µs | 0.1ms → 0.2ms | `generate` |

##### `(unnamed)`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +12.1% | +0.26ms | 100.0% | 2.1ms → 2.4ms |   711 | 3.0µs → 3.4µs | 0.2ms → 0.3ms | `generate` |

##### `$<INSTALL_INTERFACE:include>;$<BUILD_INTERFACE:/src/curl/include>`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | ---------- |
| +37.6% | +0.25ms | 100.0% | 0.7ms → 0.9ms |   136 | 4.9µs → 6.7µs | 35.0µs → 0.1ms | `generate` |

##### `$<INSTALL_INTERFACE:include>`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | ---------- |
| +35.8% | +0.16ms | 100.0% | 0.4ms → 0.6ms |   136 | 3.3µs → 4.5µs | 34.0µs → 0.1ms | `generate` |

##### `BUILD_INTERFACE`

| Change |   Delta |      % |          Time | Count |          Mean |            Max | Parent                                 |
| -----: | ------: | -----: | ------------: | ----: | ------------: | -------------: | -------------------------------------- |
| +30.5% | +0.16ms | 100.0% | 0.5ms → 0.7ms |   136 | 3.8µs → 4.9µs | 32.0µs → 0.2ms | `$<BUILD_INTERFACE:/src/curl/include>` |

##### `TRUE`

| Change |   Delta |      % |          Time |     Count |          Mean |            Max | Parent     |
| -----: | ------: | -----: | ------------: | --------: | ------------: | -------------: | ---------- |
| +13.3% | +0.13ms | 100.0% | 1.0ms → 1.2ms | 469 → 471 | 2.2µs → 2.4µs | 17.0µs → 0.1ms | `generate` |

##### `CURL::nghttp2`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| +32.2% | +0.08ms | 100.0% | 0.2ms → 0.3ms |    95 | 2.5µs → 3.4µs | 9.0µs → 0.1ms | `generate` |

##### `/src/curl/build/tests/CMakeFiles/test-am`

|   Change |   Delta |      % |          Time | Count |           Mean |           Max | Parent     |
| -------: | ------: | -----: | ------------: | ----: | -------------: | ------------: | ---------- |
| +1040.0% | +0.05ms | 100.0% | 5.0µs → 0.1ms |     2 | 2.5µs → 28.5µs | 3.0µs → 0.1ms | `generate` |

##### `if`

| Change |   Delta |           % |          Time |     Count |           Mean |            Max | Parent                                        |
| -----: | ------: | ----------: | ------------: | --------: | -------------: | -------------: | --------------------------------------------- |
| +34.1% | +0.95ms | 5.6% → 6.5% | 2.8ms → 3.7ms | 623 → 625 |  4.5µs → 6.0µs | 19.0µs → 0.1ms | `add_subdirectory`                            |
| +16.1% | +0.85ms |       10.7% | 5.3ms → 6.2ms |     1,058 |  5.0µs → 5.8µs |  0.1ms → 0.5ms | `curl_add_manual_pages`                       |
| +69.3% | +0.70ms | 2.0% → 3.0% | 1.0ms → 1.7ms | 125 → 120 | 8.1µs → 14.2µs | 27.0µs → 0.2ms | `check_function_exists`                       |
| +30.4% | +0.58ms | 3.9% → 4.4% | 1.9ms → 2.5ms | 318 → 322 |  6.0µs → 7.8µs |  0.1ms → 0.2ms | `configure`                                   |
| +75.3% | +0.48ms | 1.3% → 2.0% | 0.6ms → 1.1ms | 119 → 118 |  5.4µs → 9.6µs | 35.0µs → 0.3ms | `cmake_check_common_init_include_directories` |

##### `curl_transform_makefile_inc`

|  Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent             |
| ------: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ------------------ |
| +131.0% | +7.72ms | 100.0% | 5.9ms → 13.6ms |    13 | 0.5ms → 1.0ms | 1.0ms → 2.9ms | `add_subdirectory` |

##### `check_type_size`

| Change |   Delta |             % |              Time | Count |            Mean |               Max | Parent      |
| -----: | ------: | ------------: | ----------------: | ----: | --------------: | ----------------: | ----------- |
|  +0.5% | +4.32ms | 92.6% → 92.5% | 884.5ms → 888.8ms |    11 | 80.4ms → 80.8ms | 193.2ms → 206.5ms | `configure` |
|  +2.1% | +1.49ms |   7.4% → 7.5% |   71.0ms → 72.5ms |     1 | 71.0ms → 72.5ms |   71.0ms → 72.5ms | `include`   |

##### `set`

| Change |   Delta |           % |          Time |     Count |          Mean |             Max | Parent                                        |
| -----: | ------: | ----------: | ------------: | --------: | ------------: | --------------: | --------------------------------------------- |
| +41.0% | +0.92ms | 7.3% → 8.7% | 2.2ms → 3.2ms |       377 | 6.0µs → 8.4µs |   0.1ms → 0.6ms | `include`                                     |
| +19.5% | +0.50ms |        8.4% | 2.6ms → 3.1ms |       569 | 4.5µs → 5.4µs | 44.0µs → 41.0µs | `add_subdirectory`                            |
| +95.4% | +0.48ms | 1.6% → 2.7% | 0.5ms → 1.0ms |       116 | 4.4µs → 8.5µs |  10.0µs → 0.4ms | `cpack_encode_variables`                      |
| +86.1% | +0.45ms | 1.7% → 2.6% | 0.5ms → 1.0ms | 117 → 116 | 4.4µs → 8.3µs |  24.0µs → 0.3ms | `cmake_check_common_init_include_directories` |
| +80.9% | +0.41ms | 1.7% → 2.5% | 0.5ms → 0.9ms | 118 → 117 | 4.3µs → 7.9µs |  19.0µs → 0.2ms | `cmake_check_common_init_link_options`        |

##### `execute_process`

|  Change |   Delta |             % |            Time | Count |          Mean |           Max | Parent                          |
| ------: | ------: | ------------: | --------------: | ----: | ------------: | ------------: | ------------------------------- |
|  -46.2% | -5.99ms |  12.9% → 6.7% |  13.0ms → 7.0ms |     9 | 1.4ms → 0.8ms | 4.1ms → 1.1ms | `_pkgconfig_invoke`             |
|  +62.2% | +5.93ms |  9.5% → 14.8% |  9.5ms → 15.5ms |    10 | 1.0ms → 1.5ms | 1.3ms → 3.1ms | `_pkg_check_modules_internal`   |
|  +33.0% | +5.19ms | 15.6% → 20.0% | 15.7ms → 20.9ms |     9 | 1.7ms → 2.3ms | 5.6ms → 9.3ms | `find_package`                  |
| +411.5% | +4.91ms |   1.2% → 5.8% |   1.2ms → 6.1ms |     1 | 1.2ms → 6.1ms | 1.2ms → 6.1ms | `cmake_determine_linker_id`     |
|  -29.5% | -4.71ms | 15.9% → 10.8% | 16.0ms → 11.3ms |    12 | 1.3ms → 0.9ms | 4.0ms → 1.6ms | `_pkgconfig_get_combined_flags` |

##### `check_include_file`

| Change |    Delta |             % |              Time |   Count |            Mean |             Max | Parent            |
| -----: | -------: | ------------: | ----------------: | ------: | --------------: | --------------: | ----------------- |
|  -6.9% | -91.00ms | 91.5% → 88.9% |     1.32s → 1.23s | 24 → 22 | 55.1ms → 56.0ms | 94.3ms → 91.9ms | `configure`       |
| +24.4% | +30.06ms |  8.5% → 11.1% | 123.1ms → 153.1ms |      36 |   3.4ms → 4.3ms | 64.4ms → 97.5ms | `check_type_size` |

##### `__check_symbol_exists_impl`

| Change |    Delta |      % |          Time |   Count |            Mean |              Max | Parent                |
| -----: | -------: | -----: | ------------: | ------: | --------------: | ---------------: | --------------------- |
|  -1.9% | -45.26ms | 100.0% | 2.33s → 2.29s | 34 → 35 | 68.7ms → 65.4ms | 132.4ms → 98.1ms | `check_symbol_exists` |

##### `check_symbol_exists`

| Change |    Delta |             % |            Time |   Count |            Mean |              Max | Parent                      |
| -----: | -------: | ------------: | --------------: | ------: | --------------: | ---------------: | --------------------------- |
|  -2.8% | -62.89ms | 96.6% → 95.7% |   2.26s → 2.20s | 33 → 34 | 68.6ms → 64.8ms | 132.7ms → 98.1ms | `configure`                 |
| +23.5% | +18.71ms |   3.4% → 4.3% | 79.6ms → 98.3ms |       1 | 79.6ms → 98.3ms |  79.6ms → 98.3ms | `curl_openssl_check_exists` |

##### `__check_type_size_impl`

| Change |    Delta |      % |              Time | Count |            Mean |              Max | Parent            |
| -----: | -------: | -----: | ----------------: | ----: | --------------: | ---------------: | ----------------- |
|  -3.0% | -24.83ms | 100.0% | 829.7ms → 804.9ms |    12 | 69.1ms → 67.1ms | 96.4ms → 102.1ms | `check_type_size` |

##### `_pkgconfig_invoke`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent             |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ------------------ |
| -42.4% | -6.20ms | 100.0% | 14.6ms → 8.4ms |     9 | 1.6ms → 0.9ms | 4.3ms → 1.3ms | `pkg_get_variable` |

##### `pkg_get_variable`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Parent                        |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ----------------------------- |
| -26.3% | -5.90ms | 100.0% | 22.4ms → 16.5ms |     9 | 2.5ms → 1.8ms | 4.9ms → 3.1ms | `_pkg_check_modules_internal` |

##### `cmake_determine_compiler_id`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent    |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | --------- |
|  -8.0% | -4.51ms | 100.0% | 56.0ms → 51.5ms |     1 | 56.0ms → 51.5ms | 56.0ms → 51.5ms | `project` |

##### `_pkgconfig_get_combined_flags`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Parent                        |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ----------------------------- |
| -17.6% | -3.74ms | 100.0% | 21.3ms → 17.6ms |     3 | 7.1ms → 5.9ms | 9.4ms → 6.7ms | `_pkg_check_modules_internal` |

##### `__determine_compiler_id_test`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent                        |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------------------------- |
|  -5.0% | -2.58ms | 100.0% | 51.4ms → 48.8ms |     1 | 51.4ms → 48.8ms | 51.4ms → 48.8ms | `cmake_determine_compiler_id` |

##### `__compiler_gnu`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent    |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------- |
| -83.3% | -2.39ms | 100.0% | 2.9ms → 0.5ms |     1 | 2.9ms → 0.5ms | 2.9ms → 0.5ms | `include` |

##### `cmake_determine_compiler_id_build`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent                         |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ------------------------------ |
|  -4.8% | -2.26ms | 100.0% | 46.9ms → 44.6ms |     1 | 46.9ms → 44.6ms | 46.9ms → 44.6ms | `__determine_compiler_id_test` |

##### `check_library_exists`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent      |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ----------- |
|  -3.4% | -1.77ms | 100.0% | 51.5ms → 49.8ms |     1 | 51.5ms → 49.8ms | 51.5ms → 49.8ms | `configure` |

##### `add_library`

| Change |    Delta |             % |          Time | Count |            Mean |             Max | Parent             |
| -----: | -------: | ------------: | ------------: | ----: | --------------: | --------------: | ------------------ |
| -45.5% |  -1.11ms | 91.4% → 84.1% | 2.4ms → 1.3ms |     7 |   0.3ms → 0.2ms |   1.6ms → 0.7ms | `add_subdirectory` |
|  +7.1% | +12.00µs |  6.3% → 11.4% |         0.2ms |     7 | 24.1µs → 25.9µs | 31.0µs → 36.0µs | `find_package`     |
| +16.4% | +10.00µs |   2.3% → 4.5% |         0.1ms |     2 | 30.5µs → 35.5µs |           0.1ms | `configure`        |

##### `_cmake_find_compiler_sysroot`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent    |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | --------- |
| -54.8% | -0.85ms | 100.0% | 1.6ms → 0.7ms |     1 | 1.6ms → 0.7ms | 1.6ms → 0.7ms | `project` |

##### `__check_symbol_exists_filter_flags`

| Change |   Delta |      % |          Time |   Count |          Mean |           Max | Parent                |
| -----: | ------: | -----: | ------------: | ------: | ------------: | ------------: | --------------------- |
|  -8.5% | -0.48ms | 100.0% | 5.6ms → 5.1ms | 34 → 35 | 0.2ms → 0.1ms | 1.6ms → 0.7ms | `check_symbol_exists` |

##### `cmake_parse_implicit_link_info2`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent                         |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ------------------------------ |
|  -2.2% | -0.33ms | 100.0% | 14.6ms → 14.3ms |     1 | 14.6ms → 14.3ms | 14.6ms → 14.3ms | `cmake_determine_compiler_abi` |

##### `cmake_determine_compiler_id_check`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                         |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------------------ |
|  -7.4% | -0.32ms | 100.0% | 4.4ms → 4.1ms |     1 | 4.4ms → 4.1ms | 4.4ms → 4.1ms | `__determine_compiler_id_test` |

##### `cmake_parse_implicit_include_line`

| Change |   Delta |      % |          Time | Count |  Mean |           Max | Parent                              |
| -----: | ------: | -----: | ------------: | ----: | ----: | ------------: | ----------------------------------- |
|  -5.8% | -0.21ms | 100.0% | 3.7ms → 3.5ms |    27 | 0.1ms | 0.3ms → 0.2ms | `cmake_parse_implicit_include_info` |

##### `include_guard`

| Change |   Delta |      % |          Time | Count |           Mean |            Max | Parent    |
| -----: | ------: | -----: | ------------: | ----: | -------------: | -------------: | --------- |
| -31.5% | -0.21ms | 100.0% | 0.7ms → 0.5ms |    47 | 14.1µs → 9.7µs | 0.1ms → 36.0µs | `include` |

##### `cmake_pop_check_state`

| Change |    Delta |             % |          Time | Count |          Mean |           Max | Parent                      |
| -----: | -------: | ------------: | ------------: | ----: | ------------: | ------------: | --------------------------- |
| -23.8% |  -0.29ms | 79.0% → 68.6% | 1.2ms → 0.9ms |     7 | 0.2ms → 0.1ms | 0.3ms → 0.2ms | `configure`                 |
| +61.9% |  +0.07ms |  7.4% → 13.6% | 0.1ms → 0.2ms |     1 | 0.1ms → 0.2ms | 0.1ms → 0.2ms | `include`                   |
| +13.8% | +29.00µs | 13.7% → 17.8% |         0.2ms |     2 |         0.1ms |         0.1ms | `curl_openssl_check_exists` |

##### `/usr/include`

| Change |    Delta |             % |  Time | Count |           Mean |            Max | Parent        |
| -----: | -------: | ------------: | ----: | ----: | -------------: | -------------: | ------------- |
| -61.0% |  -0.08ms | 40.6% → 24.2% | 0.1ms |    12 | 11.3µs → 4.4µs | 0.1ms → 17.0µs | `try_compile` |
| -16.6% | -33.00µs | 59.4% → 75.8% | 0.2ms |    65 |  3.1µs → 2.6µs | 43.0µs → 7.0µs | `generate`    |

##### `CURL::OpenSSL_Crypto`

| Change |    Delta |      % |  Time | Count |          Mean |            Max | Parent     |
| -----: | -------: | -----: | ----: | ----: | ------------: | -------------: | ---------- |
| -11.7% | -35.00µs | 100.0% | 0.3ms |    95 | 3.1µs → 2.8µs | 0.1ms → 42.0µs | `generate` |

##### `/src/curl/build/tests/certs/test-localhost.nn.pub.pem`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent     |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ---------- |
| -81.0% | -17.00µs | 100.0% | 21.0µs → 4.0µs |     2 | 10.5µs → 2.0µs | 19.0µs → 2.0µs | `generate` |

##### `/src/curl/build/tests/certs/test-client-cert.pub.pem`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent     |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ---------- |
| -80.0% | -16.00µs | 100.0% | 20.0µs → 4.0µs |     2 | 10.0µs → 2.0µs | 18.0µs → 2.0µs | `generate` |

##### `/src/curl/build/tests/CMakeFiles/test-nonflaky`

| Change |    Delta |      % |           Time | Count |           Mean |            Max | Parent     |
| -----: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ---------- |
| -72.7% | -16.00µs | 100.0% | 22.0µs → 6.0µs |     2 | 11.0µs → 3.0µs | 19.0µs → 3.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_SSL_FALSESTART.3`

| Change |    Delta |      % |           Time | Count |          Mean |            Max | Parent     |
| -----: | -------: | -----: | -------------: | ----: | ------------: | -------------: | ---------- |
| -71.4% | -10.00µs | 100.0% | 14.0µs → 4.0µs |     2 | 7.0µs → 2.0µs | 12.0µs → 2.0µs | `generate` |

##### `CURL_STATICLIB;UNITTESTS`

| Change |   Delta |      % |           Time | Count |          Mean |            Max | Parent     |
| -----: | ------: | -----: | -------------: | ----: | ------------: | -------------: | ---------- |
| -52.9% | -9.00µs | 100.0% | 17.0µs → 8.0µs |     2 | 8.5µs → 4.0µs | 14.0µs → 5.0µs | `generate` |

##### `/src/curl/build/tests/tunit/tunits.c`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ---------- |
| -54.5% | -6.00µs | 100.0% | 11.0µs → 5.0µs |     2 | 5.5µs → 2.5µs | 9.0µs → 3.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_INTERFACE.3`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ---------- |
| -60.0% | -6.00µs | 100.0% | 10.0µs → 4.0µs |     2 | 5.0µs → 2.0µs | 8.0µs → 2.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLMOPT_SOCKETFUNCTION.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -55.6% | -5.00µs | 100.0% | 9.0µs → 4.0µs |     2 | 4.5µs → 2.0µs | 7.0µs → 2.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/libcurl-symbols.3`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ---------- |
| -50.0% | -5.00µs | 100.0% | 10.0µs → 5.0µs |     2 | 5.0µs → 2.5µs | 8.0µs → 3.0µs | `generate` |

##### `curltool`

| Change |   Delta |      % |            Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | --------------: | ----: | ------------: | ------------: | ---------- |
| -20.0% | -5.00µs | 100.0% | 25.0µs → 20.0µs |     9 | 2.8µs → 2.2µs | 5.0µs → 3.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLINFO_STARTTRANSFER_TIME_T.3`

| Change |   Delta |      % |            Time | Count |            Mean |             Max | Parent     |
| -----: | ------: | -----: | --------------: | ----: | --------------: | --------------: | ---------- |
| -17.2% | -5.00µs | 100.0% | 29.0µs → 24.0µs |     2 | 14.5µs → 12.0µs | 27.0µs → 22.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLINFO_SPEED_DOWNLOAD_T.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -44.4% | -4.00µs | 100.0% | 9.0µs → 5.0µs |     2 | 4.5µs → 2.5µs | 7.0µs → 3.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLINFO_TLS_SESSION.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_EXPECT_100_TIMEOUT_MS.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_PROXY_KEYPASSWD.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_PROXY_SSL_VERIFYPEER.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `generate` |

##### `/src/curl/build/docs/libcurl/opts/CURLOPT_RTSP_CLIENT_CSEQ.3`

| Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ---------- |
| -50.0% | -4.00µs | 100.0% | 8.0µs → 4.0µs |     2 | 4.0µs → 2.0µs | 6.0µs → 2.0µs | `generate` |

##### `/src/curl/build/tests/certs/CMakeFiles/clean-certs`

| Change |   Delta |      % |           Time | Count |          Mean |           Max | Parent     |
| -----: | ------: | -----: | -------------: | ----: | ------------: | ------------: | ---------- |
| -36.4% | -4.00µs | 100.0% | 11.0µs → 7.0µs |     2 | 5.5µs → 3.5µs | 8.0µs → 4.0µs | `generate` |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `configure`

| Change |     Delta |             % |              Time |   Count |              Mean |               Max | Child                 |
| -----: | --------: | ------------: | ----------------: | ------: | ----------------: | ----------------: | --------------------- |
| +26.7% | +308.04ms | 12.4% → 15.1% |     1.15s → 1.46s |      23 |   50.1ms → 63.5ms |  84.7ms → 132.6ms | `curl_internal_test`  |
|  -6.9% |  -91.00ms | 14.3% → 12.8% |     1.32s → 1.23s | 24 → 22 |   55.1ms → 56.0ms |   94.3ms → 91.9ms | `check_include_file`  |
|  -2.8% |  -62.89ms | 24.4% → 22.8% |     2.26s → 2.20s | 33 → 34 |   68.6ms → 64.8ms |  132.7ms → 98.1ms | `check_symbol_exists` |
| +81.3% |  +39.95ms |   0.5% → 0.9% |   49.2ms → 89.1ms |       1 |   49.2ms → 89.1ms |   49.2ms → 89.1ms | `check_c_source_runs` |
| +23.9% |  +38.98ms |   1.8% → 2.1% | 162.8ms → 201.8ms |       1 | 162.8ms → 201.8ms | 162.8ms → 201.8ms | `project`             |

##### `curl_internal_test`

| Change |     Delta |     % |          Time | Count |            Mean |              Max | Child         |
| -----: | --------: | ----: | ------------: | ----: | --------------: | ---------------: | ------------- |
| +26.7% | +307.25ms | 99.7% | 1.15s → 1.46s |    23 | 50.0ms → 63.3ms | 84.5ms → 132.5ms | `try_compile` |
| +46.6% |   +0.36ms |  0.1% | 0.8ms → 1.1ms |    46 | 17.0µs → 24.9µs |    0.1ms → 0.2ms | `message`     |
| +22.4% |   +0.14ms |  0.1% | 0.6ms → 0.8ms |    46 | 13.6µs → 16.6µs |  41.0µs → 46.0µs | `if`          |
| +13.3% |  +35.00µs | <0.1% |         0.3ms |    23 | 11.4µs → 13.0µs |  26.0µs → 25.0µs | `set`         |

##### `try_compile`

| Change |    Delta |     % |           Time | Count |           Mean |            Max | Child             |
| -----: | -------: | ----: | -------------: | ----: | -------------: | -------------: | ----------------- |
| -61.0% |  -0.08ms | <0.1% |          0.1ms |    12 | 11.3µs → 4.4µs | 0.1ms → 17.0µs | `/usr/include`    |
| -29.9% | -20.00µs | <0.1% | 0.1ms → 47.0µs |    20 |  3.4µs → 2.4µs |  9.0µs → 3.0µs | `OpenSSL::Crypto` |

##### `generate`

|  Change |   Delta |           % |          Time | Count |            Mean |            Max | Child                                            |
| ------: | ------: | ----------: | ------------: | ----: | --------------: | -------------: | ------------------------------------------------ |
|  +46.5% | +1.16ms | 0.7% → 0.6% | 2.5ms → 3.7ms |   960 |   2.6µs → 3.8µs |  0.1ms → 0.5ms | `libcurl_shared`                                 |
|  +43.0% | +1.04ms |        0.6% | 2.4ms → 3.4ms |   132 | 18.3µs → 26.1µs |  0.2ms → 0.5ms | `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`                |
| +194.5% | +0.98ms | 0.1% → 0.2% | 0.5ms → 1.5ms |   132 |  3.8µs → 11.3µs |  0.1ms → 0.5ms | `CURL_NO_OLDIES;$<$<BOOL:>:WIN32_LEAN_AND_MEAN>` |
| +231.2% | +0.60ms |        0.1% | 0.3ms → 0.9ms |    99 |   2.6µs → 8.7µs | 15.0µs → 0.6ms | `OpenSSL::Crypto`                                |
|  +19.7% | +0.53ms | 0.7% → 0.5% | 2.7ms → 3.2ms | 1,028 |   2.6µs → 3.1µs |  0.2ms → 0.4ms | `Threads::Threads`                               |

##### `cmake_check_source_runs`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                          |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------------------------ |
|  +83.7% | +40.14ms | 97.6% → 98.9% | 47.9ms → 88.1ms |     1 | 47.9ms → 88.1ms | 47.9ms → 88.1ms | `try_run`                      |
|  -39.3% |  -0.21ms |   1.1% → 0.4% |   0.5ms → 0.3ms |     1 |   0.5ms → 0.3ms |   0.5ms → 0.3ms | `cmake_check_common_init_args` |
| +219.5% |  +0.19ms |   0.2% → 0.3% |   0.1ms → 0.3ms |     2 |  43.5µs → 0.1ms |   0.1ms → 0.3ms | `message`                      |
|  -52.9% |  -0.06ms |   0.2% → 0.1% |  0.1ms → 49.0µs |     7 |  14.9µs → 7.0µs | 39.0µs → 24.0µs | `set`                          |
|  -21.1% | -28.00µs |   0.3% → 0.1% |           0.1ms |     8 | 16.6µs → 13.1µs | 28.0µs → 39.0µs | `if`                           |

##### `check_c_source_runs`

|  Change |    Delta |     % |            Time | Count |            Mean |             Max | Child                     |
| ------: | -------: | ----: | --------------: | ----: | --------------: | --------------: | ------------------------- |
|  +81.4% | +39.97ms | 99.9% | 49.1ms → 89.1ms |     1 | 49.1ms → 89.1ms | 49.1ms → 89.1ms | `cmake_check_source_runs` |
| +116.7% |  +7.00µs | <0.1% |  6.0µs → 13.0µs |     1 |  6.0µs → 13.0µs |  6.0µs → 13.0µs | `unset`                   |
|  -50.0% |  -6.00µs | <0.1% |  12.0µs → 6.0µs |     1 |  12.0µs → 6.0µs |  12.0µs → 6.0µs | `set`                     |

##### `cmake_determine_compiler_abi`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                               |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ----------------------------------- |
|  +62.9% | +34.31ms | 69.6% → 75.2% | 54.5ms → 88.8ms |     1 | 54.5ms → 88.8ms | 54.5ms → 88.8ms | `try_compile`                       |
| +363.5% |  +5.16ms |   1.8% → 5.6% |   1.4ms → 6.6ms |     1 |   1.4ms → 6.6ms |   1.4ms → 6.6ms | `cmake_determine_linker_id`         |
|   -2.2% |  -0.33ms | 18.7% → 12.1% | 14.6ms → 14.3ms |     1 | 14.6ms → 14.3ms | 14.6ms → 14.3ms | `cmake_parse_implicit_link_info2`   |
|   -2.8% |  -0.16ms |   7.4% → 4.8% |   5.8ms → 5.7ms |     1 |   5.8ms → 5.7ms |   5.8ms → 5.7ms | `cmake_parse_implicit_include_info` |
|  +40.0% |  +0.13ms |          0.4% |   0.3ms → 0.4ms |    50 |   6.3µs → 8.8µs | 18.0µs → 35.0µs | `if`                                |

##### `project`

| Change |    Delta |             % |             Time | Count |             Mean |              Max | Child                          |
| -----: | -------: | ------------: | ---------------: | ----: | ---------------: | ---------------: | ------------------------------ |
| +50.6% | +39.68ms | 48.1% → 58.5% | 78.4ms → 118.1ms |     1 | 78.4ms → 118.1ms | 78.4ms → 118.1ms | `cmake_determine_compiler_abi` |
|  -8.0% |  -4.51ms | 34.4% → 25.5% |  56.0ms → 51.5ms |     1 |  56.0ms → 51.5ms |  56.0ms → 51.5ms | `cmake_determine_compiler_id`  |
| +20.7% |  +4.06ms | 12.1% → 11.7% |  19.6ms → 23.7ms |    24 |    0.8ms → 1.0ms |    3.9ms → 7.1ms | `include`                      |
| -54.8% |  -0.85ms |   1.0% → 0.3% |    1.6ms → 0.7ms |     1 |    1.6ms → 0.7ms |    1.6ms → 0.7ms | `_cmake_find_compiler_sysroot` |
| -12.0% |  -0.20ms |   1.0% → 0.7% |    1.7ms → 1.5ms |     2 |    0.8ms → 0.7ms |    1.3ms → 1.0ms | `execute_process`              |

##### `check_include_file_concat_curl`

| Change |    Delta |     % |              Time |   Count |            Mean |              Max | Child                 |
| -----: | -------: | ----: | ----------------: | ------: | --------------: | ---------------: | --------------------- |
|  +4.9% | +36.56ms | 99.9% | 744.2ms → 780.7ms | 12 → 13 | 62.0ms → 60.1ms | 102.5ms → 82.1ms | `check_include_files` |
| -27.1% | -23.00µs | <0.1% |             0.1ms | 12 → 13 |   7.1µs → 4.8µs |  37.0µs → 10.0µs | `if`                  |
| +14.1% | +11.00µs | <0.1% |             0.1ms | 11 → 12 |   7.1µs → 7.4µs |  13.0µs → 15.0µs | `list`                |

##### `check_include_files`

|  Change |    Delta |             % |              Time |     Count |            Mean |              Max | Child                                  |
| ------: | -------: | ------------: | ----------------: | --------: | --------------: | ---------------: | -------------------------------------- |
|   +4.6% | +34.20ms | 98.9% → 98.7% | 736.1ms → 770.4ms |   12 → 13 | 61.3ms → 59.3ms | 101.9ms → 81.4ms | `try_compile`                          |
| +123.5% |  +0.62ms |          0.1% |     0.5ms → 1.1ms |   24 → 26 | 20.8µs → 42.8µs |    0.1ms → 0.5ms | `message`                              |
|  +19.1% |  +0.24ms |          0.2% |     1.3ms → 1.5ms |   12 → 13 |           0.1ms |            0.2ms | `cmake_check_common_init_compile_args` |
|  +24.9% |  +0.24ms |   0.1% → 0.2% |     1.0ms → 1.2ms | 108 → 117 |  8.8µs → 10.2µs |            0.2ms | `if`                                   |
|  +29.0% |  +0.20ms |          0.1% |     0.7ms → 0.9ms | 117 → 133 |   5.7µs → 6.5µs |   25.0µs → 0.1ms | `string`                               |

##### `curl_openssl_check_exists`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                   |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ----------------------- |
| +23.5% | +18.71ms | 53.2% → 52.9% | 79.6ms → 98.3ms |     1 | 79.6ms → 98.3ms | 79.6ms → 98.3ms | `check_symbol_exists`   |
| +25.6% | +17.76ms | 46.2% → 46.8% | 69.2ms → 87.0ms |     1 | 69.2ms → 87.0ms | 69.2ms → 87.0ms | `check_function_exists` |
| -65.9% |  -0.17ms |  0.2% → <0.1% |   0.3ms → 0.1ms |    14 |  18.0µs → 6.1µs |  0.2ms → 20.0µs | `if`                    |
| +13.8% | +29.00µs |          0.1% |           0.2ms |     2 |           0.1ms |           0.1ms | `cmake_pop_check_state` |
| -55.8% | -24.00µs |         <0.1% | 43.0µs → 19.0µs |     4 |  10.8µs → 4.8µs |  29.0µs → 6.0µs | `list`                  |

##### `add_subdirectory`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                         |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ----------------------------- |
|  +28.6% | +16.93ms | 52.6% → 54.6% | 59.3ms → 76.2ms |    10 |   5.9ms → 7.6ms | 46.7ms → 56.3ms | `add_subdirectory`            |
| +131.0% |  +7.72ms |   5.2% → 9.7% |  5.9ms → 13.6ms |    13 |   0.5ms → 1.0ms |   1.0ms → 2.9ms | `curl_transform_makefile_inc` |
| +178.9% |  +4.65ms |   2.3% → 5.2% |   2.6ms → 7.3ms |     7 |   0.4ms → 1.0ms |   2.0ms → 5.3ms | `install`                     |
|  +11.6% |  +3.78ms | 29.0% → 26.1% | 32.7ms → 36.5ms |     2 | 16.3ms → 18.2ms | 26.5ms → 29.4ms | `curl_add_manual_pages`       |
|  -68.5% |  -3.69ms |   4.8% → 1.2% |   5.4ms → 1.7ms |   140 | 38.4µs → 12.1µs |   4.4ms → 0.5ms | `string`                      |

##### `cmake_check_source_compiles`

| Change |    Delta |             % |              Time | Count |            Mean |             Max | Child                          |
| -----: | -------: | ------------: | ----------------: | ----: | --------------: | --------------: | ------------------------------ |
|  +5.8% | +24.43ms | 99.2% → 99.0% | 418.7ms → 443.2ms |     7 | 59.8ms → 63.3ms | 80.8ms → 78.2ms | `try_compile`                  |
| +30.1% |  +0.42ms |   0.3% → 0.4% |     1.4ms → 1.8ms |     7 |   0.2ms → 0.3ms |   0.2ms → 0.4ms | `cmake_check_common_init_args` |
| +21.6% |  +0.08ms |          0.1% |             0.4ms |    56 |   6.4µs → 7.7µs | 21.0µs → 22.0µs | `if`                           |
| +16.3% | +41.00µs |          0.1% |             0.3ms |    14 | 18.0µs → 20.9µs | 30.0µs → 39.0µs | `message`                      |
| +11.9% | +32.00µs |          0.1% |             0.3ms |    56 |   4.8µs → 5.4µs | 23.0µs → 12.0µs | `set`                          |

##### `find_package`

| Change |   Delta |             % |            Time | Count |            Mean |             Max | Child                 |
| -----: | ------: | ------------: | --------------: | ----: | --------------: | --------------: | --------------------- |
| +11.8% | +5.58ms | 21.5% → 21.6% | 47.2ms → 52.8ms |     8 |   5.9ms → 6.6ms |  10.9ms → 8.6ms | `find_package`        |
| +33.0% | +5.19ms |   7.2% → 8.5% | 15.7ms → 20.9ms |     9 |   1.7ms → 2.3ms |   5.6ms → 9.3ms | `execute_process`     |
|  +7.4% | +4.66ms | 28.5% → 27.4% | 62.5ms → 67.2ms |     1 | 62.5ms → 67.2ms | 62.5ms → 67.2ms | `_threads_check_libc` |
| +60.7% | +4.22ms |   3.2% → 4.6% |  7.0ms → 11.2ms |    11 |   0.6ms → 1.0ms |   2.2ms → 4.1ms | `find_library`        |
|  +4.8% | +3.42ms | 32.6% → 30.6% | 71.5ms → 74.9ms |     8 |   8.9ms → 9.4ms | 20.4ms → 17.6ms | `pkg_check_modules`   |

##### `check_struct_has_member`

|  Change |    Delta |     % |              Time | Count |            Mean |             Max | Child                   |
| ------: | -------: | ----: | ----------------: | ----: | --------------: | --------------: | ----------------------- |
|  +13.2% | +20.39ms | 99.8% | 154.0ms → 174.4ms |     3 | 51.3ms → 58.1ms | 56.5ms → 68.7ms | `check_source_compiles` |
|  +84.8% | +28.00µs | <0.1% |    33.0µs → 0.1ms |     6 |  5.5µs → 10.2µs |  7.0µs → 31.0µs | `if`                    |
| +133.3% | +28.00µs | <0.1% |   21.0µs → 49.0µs |     3 |  7.0µs → 16.3µs |  8.0µs → 29.0µs | `string`                |
|  -41.9% | -13.00µs | <0.1% |   31.0µs → 18.0µs |     3 |  10.3µs → 6.0µs | 22.0µs → 10.0µs | `foreach`               |
|   +1.7% |  +1.00µs | <0.1% |             0.1ms |     9 |   6.4µs → 6.6µs | 21.0µs → 12.0µs | `set`                   |

##### `check_source_compiles`

| Change |    Delta |              % |              Time | Count |            Mean |             Max | Child                         |
| -----: | -------: | -------------: | ----------------: | ----: | --------------: | --------------: | ----------------------------- |
| +13.4% | +20.65ms | 99.8% → 100.0% | 153.7ms → 174.3ms |     3 | 51.2ms → 58.1ms | 56.2ms → 68.7ms | `cmake_check_source_compiles` |

##### `include`

|  Change |   Delta |             % |            Time | Count |            Mean |             Max | Child                    |
| ------: | ------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------------------ |
| +298.0% | +3.82ms |   0.4% → 1.4% |   1.3ms → 5.1ms |     1 |   1.3ms → 5.1ms |   1.3ms → 5.1ms | `__linux_linker_gnu`     |
|  +25.9% | +3.63ms |   3.9% → 4.7% | 14.0ms → 17.6ms |    67 |   0.2ms → 0.3ms |   2.6ms → 2.3ms | `include`                |
|  +68.6% | +2.85ms |   1.2% → 1.9% |   4.2ms → 7.0ms |     2 |   2.1ms → 3.5ms |   2.2ms → 3.5ms | `cpack_encode_variables` |
|  -83.3% | -2.39ms |   0.8% → 0.1% |   2.9ms → 0.5ms |     1 |   2.9ms → 0.5ms |   2.9ms → 0.5ms | `__compiler_gnu`         |
|   +2.1% | +1.49ms | 19.8% → 19.4% | 71.0ms → 72.5ms |     1 | 71.0ms → 72.5ms | 71.0ms → 72.5ms | `check_type_size`        |

##### `curl_dependency_option`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Child          |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | -------------- |
|  +46.0% | +14.23ms | 99.2% → 98.7% | 30.9ms → 45.1ms |     3 | 10.3ms → 15.0ms | 12.4ms → 17.3ms | `find_package` |
| +671.4% |  +0.19ms |   0.1% → 0.5% |  28.0µs → 0.2ms |     3 |   9.3µs → 0.1ms |  16.0µs → 0.2ms | `set_property` |
|  +29.6% |  +8.00µs |          0.1% | 27.0µs → 35.0µs |     3 |  9.0µs → 11.7µs | 15.0µs → 21.0µs | `set`          |
|   +8.6% |  +5.00µs |   0.2% → 0.1% |           0.1ms |     6 |  9.7µs → 10.5µs | 22.0µs → 33.0µs | `if`           |

##### `check_function_exists`

| Change |   Delta |             % |          Time |     Count |            Mean |             Max | Child                          |
| -----: | ------: | ------------: | ------------: | --------: | --------------: | --------------: | ------------------------------ |
|  +0.2% | +3.78ms | 99.3% → 99.0% | 1.71s → 1.72s |   25 → 24 | 68.5ms → 71.6ms | 94.9ms → 98.9ms | `try_compile`                  |
| +50.2% | +2.83ms |   0.3% → 0.5% | 5.6ms → 8.5ms |   25 → 24 |   0.2ms → 0.4ms |   0.6ms → 0.8ms | `cmake_check_common_init_args` |
| +69.3% | +0.70ms |          0.1% | 1.0ms → 1.7ms | 125 → 120 |  8.1µs → 14.2µs |  27.0µs → 0.2ms | `if`                           |
| +35.0% | +0.52ms |          0.1% | 1.5ms → 2.0ms |   25 → 24 |           0.1ms |   0.2ms → 0.4ms | `cmake_check_common_cleanup`   |
| +41.1% | +0.33ms |  <0.1% → 0.1% | 0.8ms → 1.1ms |   50 → 48 | 16.3µs → 23.9µs |           0.1ms | `message`                      |

##### `$<$<BOOL:>:WIN32_LEAN_AND_MEAN>`

| Change |   Delta |             % |          Time | Count |            Mean |           Max | Child      |
| -----: | ------: | ------------: | ------------: | ----: | --------------: | ------------: | ---------- |
| +42.0% | +0.65ms | 64.1% → 63.6% | 1.5ms → 2.2ms |   132 | 11.7µs → 16.6µs | 0.2ms → 0.5ms | `$<BOOL:>` |

##### `$<BOOL:>`

| Change |   Delta |             % |          Time | Count |          Mean |           Max | Child  |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | ------------: | ------ |
| +53.6% | +0.38ms | 45.6% → 49.3% | 0.7ms → 1.1ms |   132 | 5.3µs → 8.2µs | 0.2ms → 0.4ms | `BOOL` |

##### `$<BUILD_INTERFACE:/src/curl/include>`

| Change |   Delta |             % |          Time | Count |          Mean |            Max | Child             |
| -----: | ------: | ------------: | ------------: | ----: | ------------: | -------------: | ----------------- |
| +30.5% | +0.16ms | 40.1% → 42.8% | 0.5ms → 0.7ms |   136 | 3.8µs → 4.9µs | 32.0µs → 0.2ms | `BUILD_INTERFACE` |

##### `curl_transform_makefile_inc`

|  Change |    Delta |             % |          Time | Count |           Mean |            Max | Child          |
| ------: | -------: | ------------: | ------------: | ----: | -------------: | -------------: | -------------- |
|  +79.4% |  +3.32ms | 71.0% → 55.1% | 4.2ms → 7.5ms |    91 | 45.9µs → 0.1ms |  0.3ms → 1.1ms | `string`       |
| +229.1% |  +2.22ms | 16.4% → 23.4% | 1.0ms → 3.2ms |    26 | 37.3µs → 0.1ms |  0.1ms → 0.7ms | `file`         |
|  +43.0% | +37.00µs |   1.5% → 0.9% |         0.1ms |    13 |  6.6µs → 9.5µs | 8.0µs → 15.0µs | `set_property` |

##### `check_type_size`

| Change |    Delta |             % |              Time | Count |            Mean |              Max | Child                    |
| -----: | -------: | ------------: | ----------------: | ----: | --------------: | ---------------: | ------------------------ |
| +24.4% | +30.06ms | 12.9% → 15.9% | 123.1ms → 153.1ms |    36 |   3.4ms → 4.3ms |  64.4ms → 97.5ms | `check_include_file`     |
|  -3.0% | -24.83ms | 86.8% → 83.7% | 829.7ms → 804.9ms |    12 | 69.1ms → 67.1ms | 96.4ms → 102.1ms | `__check_type_size_impl` |
| +76.7% |  +0.36ms |  <0.1% → 0.1% |     0.5ms → 0.8ms |    84 |   5.6µs → 9.8µs |   24.0µs → 0.3ms | `if`                     |
| -36.1% |  -0.24ms |  0.1% → <0.1% |     0.7ms → 0.4ms |    72 |   9.3µs → 6.0µs |   0.2ms → 18.0µs | `set`                    |
| +64.5% |  +0.11ms |         <0.1% |     0.2ms → 0.3ms |    12 | 14.1µs → 23.2µs |   17.0µs → 0.1ms | `cmake_parse_arguments`  |

##### `check_include_file`

|  Change |    Delta |             % |          Time |     Count |            Mean |             Max | Child                                  |
| ------: | -------: | ------------: | ------------: | --------: | --------------: | --------------: | -------------------------------------- |
|   -4.7% | -67.65ms | 99.1% → 98.5% | 1.43s → 1.37s |   26 → 24 | 55.1ms → 56.9ms | 93.9ms → 96.4ms | `try_compile`                          |
|  +41.0% |  +1.05ms |   0.2% → 0.3% | 2.6ms → 3.6ms |   26 → 24 |   0.1ms → 0.2ms |   0.1ms → 0.6ms | `cmake_check_common_init_compile_args` |
| +108.6% |  +0.62ms |  <0.1% → 0.1% | 0.6ms → 1.2ms |   26 → 24 | 22.0µs → 49.7µs |  27.0µs → 0.4ms | `cmake_check_common_init_link_options` |
|  +71.3% |  +0.56ms |          0.1% | 0.8ms → 1.3ms |   52 → 48 | 15.1µs → 28.0µs |  35.0µs → 0.4ms | `message`                              |
|  +14.4% |  +0.23ms |          0.1% | 1.6ms → 1.9ms | 216 → 202 |   7.5µs → 9.2µs |           0.1ms | `if`                                   |

##### `__check_symbol_exists_impl`

| Change |    Delta |             % |           Time |     Count |            Mean |              Max | Child                          |
| -----: | -------: | ------------: | -------------: | --------: | --------------: | ---------------: | ------------------------------ |
|  -2.1% | -48.53ms | 99.0% → 98.8% |  2.31s → 2.26s |   34 → 35 | 67.9ms → 64.6ms | 131.3ms → 97.6ms | `try_compile`                  |
| +11.0% |  +1.06ms |   0.4% → 0.5% | 9.6ms → 10.7ms |   34 → 35 |           0.3ms |    1.6ms → 1.1ms | `cmake_check_common_init_args` |
| +22.5% |  +0.37ms |          0.1% |  1.6ms → 2.0ms | 170 → 175 |  9.7µs → 11.5µs |   29.0µs → 0.1ms | `if`                           |
| +43.0% |  +0.32ms |         <0.1% |  0.8ms → 1.1ms | 102 → 105 |  7.4µs → 10.2µs |   20.0µs → 0.1ms | `set`                          |
| +18.5% |  +0.31ms |          0.1% |  1.7ms → 2.0ms | 300 → 317 |   5.6µs → 6.3µs |            0.1ms | `string`                       |

##### `check_symbol_exists`

|  Change |    Delta |             % |          Time |   Count |            Mean |              Max | Child                                 |
| ------: | -------: | ------------: | ------------: | ------: | --------------: | ---------------: | ------------------------------------- |
|   -1.9% | -45.26ms | 99.6% → 99.5% | 2.33s → 2.29s | 34 → 35 | 68.7ms → 65.4ms | 132.4ms → 98.1ms | `__check_symbol_exists_impl`          |
|  +34.2% |  +0.97ms |   0.1% → 0.2% | 2.8ms → 3.8ms | 34 → 35 |           0.1ms |    0.2ms → 0.3ms | `__check_symbol_exists_restore_flags` |
|   -8.5% |  -0.48ms |          0.2% | 5.6ms → 5.1ms | 34 → 35 |   0.2ms → 0.1ms |    1.6ms → 0.7ms | `__check_symbol_exists_filter_flags`  |
| +184.7% |  +0.41ms |         <0.1% | 0.2ms → 0.6ms | 34 → 35 |  6.5µs → 18.1µs |   42.0µs → 0.4ms | `if`                                  |

##### `__check_type_size_impl`

| Change |    Delta |             % |              Time | Count |            Mean |             Max | Child                          |
| -----: | -------: | ------------: | ----------------: | ----: | --------------: | --------------: | ------------------------------ |
|  -3.8% | -30.52ms | 98.0% → 97.2% | 812.7ms → 782.2ms |    12 | 67.7ms → 65.2ms | 93.0ms → 99.1ms | `try_compile`                  |
| +34.0% |  +2.63ms |   0.9% → 1.3% |    7.7ms → 10.4ms |    35 |   0.2ms → 0.3ms |   2.6ms → 3.5ms | `file`                         |
| +28.7% |  +0.68ms |   0.3% → 0.4% |     2.4ms → 3.1ms |    12 |   0.2ms → 0.3ms |   0.3ms → 0.8ms | `cmake_check_common_init_args` |
| +17.1% |  +0.21ms |   0.1% → 0.2% |     1.2ms → 1.4ms |   163 |   7.4µs → 8.7µs |  0.1ms → 39.0µs | `if`                           |
| +10.2% |  +0.09ms |          0.1% |     0.9ms → 1.0ms |   147 |   6.2µs → 6.8µs |           0.1ms | `set`                          |

##### `_pkgconfig_invoke`

| Change |    Delta |             % |           Time | Count |            Mean |             Max | Child             |
| -----: | -------: | ------------: | -------------: | ----: | --------------: | --------------: | ----------------- |
| -46.2% |  -5.99ms | 88.6% → 82.6% | 13.0ms → 7.0ms |     9 |   1.4ms → 0.8ms |   4.1ms → 1.1ms | `execute_process` |
| -29.1% |  -0.12ms |   2.7% → 3.4% |  0.4ms → 0.3ms |    27 | 14.8µs → 10.5µs |  0.1ms → 16.0µs | `if`              |
| -23.9% | -27.00µs |   0.8% → 1.0% |          0.1ms |    18 |   6.3µs → 4.8µs |  20.0µs → 9.0µs | `set`             |
| +18.4% | +23.00µs |   0.9% → 1.8% |          0.1ms |     9 | 13.9µs → 16.4µs | 27.0µs → 36.0µs | `string`          |
|  -4.1% | -11.00µs |   1.9% → 3.1% |          0.3ms |     9 | 30.1µs → 28.9µs |  0.1ms → 41.0µs | `_pkgconfig_set`  |

##### `pkg_get_variable`

| Change |    Delta |             % |           Time | Count |           Mean |             Max | Child                        |
| -----: | -------: | ------------: | -------------: | ----: | -------------: | --------------: | ---------------------------- |
| -42.4% |  -6.20ms | 65.2% → 51.0% | 14.6ms → 8.4ms |     9 |  1.6ms → 0.9ms |   4.3ms → 1.3ms | `_pkgconfig_invoke`          |
|  +2.6% |  +0.17ms | 28.0% → 39.0% |  6.3ms → 6.5ms |     9 |          0.7ms |   1.4ms → 1.6ms | `_pkg_set_path_internal`     |
|  -3.8% | -32.00µs |   3.7% → 4.8% |          0.8ms |     9 |          0.1ms |   0.2ms → 0.1ms | `_pkg_restore_path_internal` |
|  +6.9% | +10.00µs |   0.6% → 0.9% |  0.1ms → 0.2ms |    27 |  5.3µs → 5.7µs | 14.0µs → 20.0µs | `set`                        |
| -10.0% |  -9.00µs |   0.4% → 0.5% |          0.1ms |     9 | 10.0µs → 9.0µs | 17.0µs → 12.0µs | `cmake_parse_arguments`      |

##### `cmake_determine_compiler_id`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                          |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ------------------------------ |
|   -5.0% |  -2.58ms | 91.7% → 94.7% | 51.4ms → 48.8ms |     1 | 51.4ms → 48.8ms | 51.4ms → 48.8ms | `__determine_compiler_id_test` |
|  -30.6% |  -0.79ms |   4.6% → 3.5% |   2.6ms → 1.8ms |     1 |   2.6ms → 1.8ms |   2.6ms → 1.8ms | `execute_process`              |
|  -66.9% |  -0.39ms |   1.1% → 0.4% |   0.6ms → 0.2ms |    39 |  15.1µs → 5.0µs |  0.4ms → 26.0µs | `set`                          |
| +161.5% | +21.00µs |  <0.1% → 0.1% | 13.0µs → 34.0µs |     2 |  6.5µs → 17.0µs |  8.0µs → 30.0µs | `list`                         |
|   +5.2% | +12.00µs |   0.4% → 0.5% |           0.2ms |    32 |   7.3µs → 7.6µs | 23.0µs → 26.0µs | `if`                           |

##### `_pkgconfig_get_combined_flags`

| Change |   Delta |             % |            Time | Count |            Mean |           Max | Child                    |
| -----: | ------: | ------------: | --------------: | ----: | --------------: | ------------: | ------------------------ |
| -29.5% | -4.71ms | 75.0% → 64.2% | 16.0ms → 11.3ms |    12 |   1.3ms → 0.9ms | 4.0ms → 1.6ms | `execute_process`        |
| +17.5% | +0.82ms | 22.1% → 31.5% |   4.7ms → 5.5ms |    12 |   0.4ms → 0.5ms | 0.8ms → 1.0ms | `_pkgconfig_parse_flags` |
| +78.6% | +0.15ms |   0.9% → 2.0% |   0.2ms → 0.3ms |    12 | 16.0µs → 28.6µs | 0.1ms → 0.2ms | `if`                     |

##### `__determine_compiler_id_test`

| Change |   Delta |             % |            Time | Count |            Mean |             Max | Child                               |
| -----: | ------: | ------------: | --------------: | ----: | --------------: | --------------: | ----------------------------------- |
|  -4.8% | -2.26ms | 91.2% → 91.4% | 46.9ms → 44.6ms |     1 | 46.9ms → 44.6ms | 46.9ms → 44.6ms | `cmake_determine_compiler_id_build` |
|  -7.4% | -0.32ms |   8.5% → 8.3% |   4.4ms → 4.1ms |     1 |   4.4ms → 4.1ms |   4.4ms → 4.1ms | `cmake_determine_compiler_id_check` |
| +11.1% | +2.00µs |         <0.1% | 18.0µs → 20.0µs |     1 | 18.0µs → 20.0µs | 18.0µs → 20.0µs | `message`                           |
| +25.0% | +1.00µs |         <0.1% |   4.0µs → 5.0µs |     1 |   4.0µs → 5.0µs |   4.0µs → 5.0µs | `separate_arguments`                |
| +25.0% | +1.00µs |         <0.1% |   4.0µs → 5.0µs |     1 |   4.0µs → 5.0µs |   4.0µs → 5.0µs | `if`                                |

##### `__compiler_gnu`

| Change |    Delta |            % |            Time | Count |          Mean |            Max | Child    |
| -----: | -------: | -----------: | --------------: | ----: | ------------: | -------------: | -------- |
| -29.5% | -31.00µs | 3.7% → 15.5% |           0.1ms |    12 | 8.8µs → 6.2µs | 37.0µs → 8.0µs | `if`     |
|  -6.6% | -10.00µs | 5.3% → 29.7% |   0.2ms → 0.1ms |    34 | 4.5µs → 4.2µs | 13.0µs → 9.0µs | `set`    |
|  +3.2% |  +1.00µs |  1.1% → 6.7% | 31.0µs → 32.0µs |     8 | 3.9µs → 4.0µs |  4.0µs → 5.0µs | `string` |
| -11.1% |  -1.00µs |  0.3% → 1.7% |   9.0µs → 8.0µs |     2 | 4.5µs → 4.0µs |  5.0µs → 4.0µs | `list`   |

##### `cmake_determine_compiler_id_build`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                               |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ----------------------------------- |
|  -9.0% |  -3.15ms | 74.4% → 71.1% | 34.9ms → 31.7ms |     1 | 34.9ms → 31.7ms | 34.9ms → 31.7ms | `execute_process`                   |
|  +7.1% |  +0.82ms | 24.6% → 27.7% | 11.5ms → 12.4ms |     1 | 11.5ms → 12.4ms | 11.5ms → 12.4ms | `cmake_determine_compiler_id_write` |
| +24.7% | +39.00µs |   0.3% → 0.4% |           0.2ms |     4 | 39.5µs → 49.3µs |           0.1ms | `file`                              |
| +36.1% | +13.00µs |          0.1% | 36.0µs → 49.0µs |     6 |   6.0µs → 8.2µs | 11.0µs → 22.0µs | `set`                               |
| +18.8% | +12.00µs |   0.1% → 0.2% |           0.1ms |     6 | 10.7µs → 12.7µs | 29.0µs → 32.0µs | `if`                                |

##### `check_library_exists`

|  Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                        |
| ------: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ---------------------------- |
|   -3.8% |  -1.93ms | 99.3% → 99.0% | 51.2ms → 49.3ms |     1 | 51.2ms → 49.3ms | 51.2ms → 49.3ms | `try_compile`                |
| +117.8% |  +0.05ms |   0.1% → 0.2% |  45.0µs → 0.1ms |     1 |  45.0µs → 0.1ms |  45.0µs → 0.1ms | `cmake_check_common_cleanup` |
| +113.6% | +25.00µs |  <0.1% → 0.1% | 22.0µs → 47.0µs |     2 | 11.0µs → 23.5µs | 17.0µs → 41.0µs | `message`                    |
|  +58.6% | +17.00µs |          0.1% | 29.0µs → 46.0µs |     5 |   5.8µs → 9.2µs |  9.0µs → 19.0µs | `if`                         |
| +118.2% | +13.00µs |         <0.1% | 11.0µs → 24.0µs |     1 | 11.0µs → 24.0µs | 11.0µs → 24.0µs | `unset`                      |

##### `_cmake_find_compiler_sysroot`

| Change |   Delta |             % |          Time | Count |            Mean |            Max | Child             |
| -----: | ------: | ------------: | ------------: | ----: | --------------: | -------------: | ----------------- |
| -59.1% | -0.86ms | 93.4% → 84.6% | 1.5ms → 0.6ms |     1 |   1.5ms → 0.6ms |  1.5ms → 0.6ms | `execute_process` |
| +17.0% | +9.00µs |   3.4% → 8.8% |         0.1ms |     2 | 26.5µs → 31.0µs | 45.0µs → 0.1ms | `if`              |
| +14.3% | +1.00µs |   0.4% → 1.1% | 7.0µs → 8.0µs |     1 |   7.0µs → 8.0µs |  7.0µs → 8.0µs | `set`             |

##### `__check_symbol_exists_filter_flags`

| Change |   Delta |             % |          Time |     Count |            Mean |             Max | Child     |
| -----: | ------: | ------------: | ------------: | --------: | --------------: | --------------: | --------- |
| +51.5% | +0.31ms | 10.9% → 18.0% | 0.6ms → 0.9ms | 102 → 105 |   6.0µs → 8.8µs |  37.0µs → 0.1ms | `set`     |
|  -5.8% | -0.09ms | 29.0% → 29.8% | 1.6ms → 1.5ms | 136 → 140 | 11.9µs → 10.9µs |           0.1ms | `string`  |
|  +4.1% | +8.00µs |   3.4% → 3.9% |         0.2ms |   34 → 35 |           5.7µs | 25.0µs → 14.0µs | `if`      |
|  +1.9% | +4.00µs |   3.9% → 4.3% |         0.2ms |   34 → 35 |   6.4µs → 6.3µs | 41.0µs → 21.0µs | `foreach` |

##### `cmake_parse_implicit_link_info2`

| Change |    Delta |             % |            Time | Count |            Mean |             Max | Child                   |
| -----: | -------: | ------------: | --------------: | ----: | --------------: | --------------: | ----------------------- |
|  +1.2% |  +0.06ms | 34.0% → 35.2% |           5.0ms |   610 |   8.2µs → 8.3µs |           0.1ms | `if`                    |
| +16.9% | +34.00µs |   1.4% → 1.6% |           0.2ms |    40 |   5.0µs → 5.9µs | 16.0µs → 32.0µs | `list`                  |
|  +1.0% | +17.00µs | 11.9% → 12.3% |   1.7ms → 1.8ms |   203 |           8.6µs |           0.3ms | `string`                |
|  +1.9% | +14.00µs |   5.0% → 5.2% |           0.7ms |   182 |   4.0µs → 4.1µs |          30.0µs | `set`                   |
| +10.5% |  +2.00µs |          0.1% | 19.0µs → 21.0µs |     1 | 19.0µs → 21.0µs | 19.0µs → 21.0µs | `cmake_parse_arguments` |

##### `cmake_determine_compiler_id_check`

| Change |    Delta |             % |            Time | Count |          Mean |             Max | Child          |
| -----: | -------: | ------------: | --------------: | ----: | ------------: | --------------: | -------------- |
|  -1.7% | -28.00µs | 37.6% → 39.9% |           1.6ms |   308 | 5.4µs → 5.3µs | 19.0µs → 17.0µs | `if`           |
|  -5.4% | -15.00µs |   6.4% → 6.5% |           0.3ms |    58 | 4.8µs → 4.6µs | 23.0µs → 27.0µs | `set`          |
|  -8.5% | -12.00µs |          3.2% |           0.1ms |    32 | 4.4µs → 4.1µs | 22.0µs → 14.0µs | `foreach`      |
|  -1.8% | -11.00µs | 13.6% → 14.4% |           0.6ms |     2 |         0.3ms |           0.6ms | `file`         |
| -22.2% |  -4.00µs |   0.4% → 0.3% | 18.0µs → 14.0µs |     3 | 6.0µs → 4.7µs |   8.0µs → 5.0µs | `cmake_policy` |

##### `cmake_parse_implicit_include_line`

| Change |   Delta |             % |          Time | Count |           Mean |            Max | Child   |
| -----: | ------: | ------------: | ------------: | ----: | -------------: | -------------: | ------- |
|  -5.1% | -0.10ms | 52.9% → 53.3% | 2.0ms → 1.9ms |   189 | 10.4µs → 9.9µs |          0.1ms | `if`    |
| -30.3% | -0.09ms |   7.7% → 5.7% | 0.3ms → 0.2ms |    54 |  5.3µs → 3.7µs |  0.1ms → 5.0µs | `unset` |
|  -1.9% | -2.00µs |   2.8% → 2.9% |         0.1ms |    27 |  3.9µs → 3.8µs | 10.0µs → 9.0µs | `set`   |

##### `cmake_pop_check_state`

| Change |    Delta |             % |          Time | Count |            Mean |             Max | Child  |
| -----: | -------: | ------------: | ------------: | ----: | --------------: | --------------: | ------ |
| -17.2% |  -0.12ms | 46.6% → 44.0% | 0.7ms → 0.6ms |    80 |   8.9µs → 7.4µs |  0.1ms → 31.0µs | `set`  |
| -11.1% | -16.00µs |   9.4% → 9.5% |         0.1ms |    10 | 14.4µs → 12.8µs | 22.0µs → 19.0µs | `math` |
|  +3.5% |  +4.00µs |   7.5% → 8.8% |         0.1ms |    10 | 11.5µs → 11.9µs | 20.0µs → 18.0µs | `if`   |

### Count

#### Regressions

Thread spans with the largest increase in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

| Change | Delta |            % |         Count | Span                                               |
| -----: | ----: | -----------: | ------------: | -------------------------------------------------- |
|  +1.3% |   +34 |  8.1% → 8.2% | 2,616 → 2,650 | `string`                                           |
|  +0.1% |    +4 |        17.5% | 5,665 → 5,669 | `set`                                              |
|  +1.1% |    +4 |         1.2% |     376 → 380 | `foreach`                                          |
|  +1.4% |    +2 |         0.4% |     142 → 144 | `add_dependencies`                                 |
|  +0.4% |    +2 |  1.4% → 1.5% |     469 → 471 | `TRUE`                                             |
|    new |    +2 | 0.0% → <0.1% |         0 → 2 | `/src/curl/build/tests/unit/CMakeFiles/unittested` |
|  +3.3% |    +1 |         0.1% |       30 → 31 | `add_custom_target`                                |
|  +2.9% |    +1 |         0.1% |       34 → 35 | `check_symbol_exists`                              |
|  +2.9% |    +1 |         0.1% |       34 → 35 | `__check_symbol_exists_filter_flags`               |
|  +2.9% |    +1 |         0.1% |       34 → 35 | `__check_symbol_exists_impl`                       |
|  +2.9% |    +1 |         0.1% |       34 → 35 | `__check_symbol_exists_restore_flags`              |
|  +8.3% |    +1 |        <0.1% |       12 → 13 | `check_include_file_concat_curl`                   |
|  +8.3% |    +1 |        <0.1% |       12 → 13 | `check_include_files`                              |
|    new |    +1 | 0.0% → <0.1% |         0 → 1 | `Running unittested`                               |

##### Compilation

| Change | Delta |            % |     Count | Span                                               |
| -----: | ----: | -----------: | --------: | -------------------------------------------------- |
|  +0.4% |    +2 |  1.4% → 1.5% | 469 → 471 | `TRUE`                                             |
|    new |    +2 | 0.0% → <0.1% |     0 → 2 | `/src/curl/build/tests/unit/CMakeFiles/unittested` |
|    new |    +1 | 0.0% → <0.1% |     0 → 1 | `Running unittested`                               |

##### Script

| Change | Delta |           % |         Count | Span                                  |
| -----: | ----: | ----------: | ------------: | ------------------------------------- |
|  +1.3% |   +34 | 8.1% → 8.2% | 2,616 → 2,650 | `string`                              |
|  +0.1% |    +4 |       17.5% | 5,665 → 5,669 | `set`                                 |
|  +1.1% |    +4 |        1.2% |     376 → 380 | `foreach`                             |
|  +1.4% |    +2 |        0.4% |     142 → 144 | `add_dependencies`                    |
|  +3.3% |    +1 |        0.1% |       30 → 31 | `add_custom_target`                   |
|  +2.9% |    +1 |        0.1% |       34 → 35 | `check_symbol_exists`                 |
|  +2.9% |    +1 |        0.1% |       34 → 35 | `__check_symbol_exists_filter_flags`  |
|  +2.9% |    +1 |        0.1% |       34 → 35 | `__check_symbol_exists_impl`          |
|  +2.9% |    +1 |        0.1% |       34 → 35 | `__check_symbol_exists_restore_flags` |
|  +8.3% |    +1 |       <0.1% |       12 → 13 | `check_include_file_concat_curl`      |
|  +8.3% |    +1 |       <0.1% |       12 → 13 | `check_include_files`                 |

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

| Change | Delta |    % |     Count | Span                                          |
| -----: | ----: | ---: | --------: | --------------------------------------------- |
|  -0.6% |    -2 | 1.0% | 332 → 330 | `message`                                     |
|  -0.8% |    -2 | 0.7% | 243 → 241 | `file`                                        |
|  -3.3% |    -2 | 0.2% |   60 → 58 | `check_include_file`                          |
|  -0.7% |    -1 | 0.4% | 143 → 142 | `mark_as_advanced`                            |
|  -0.7% |    -1 | 0.4% | 141 → 140 | `try_compile`                                 |
|  -0.9% |    -1 | 0.3% | 108 → 107 | `option`                                      |
|  -0.9% |    -1 | 0.4% | 117 → 116 | `cmake_check_common_init_compile_args`        |
|  -0.8% |    -1 | 0.4% | 118 → 117 | `cmake_check_common_init_compile_flags`       |
|  -0.9% |    -1 | 0.4% | 117 → 116 | `cmake_check_common_init_include_directories` |
|  -0.8% |    -1 | 0.4% | 118 → 117 | `cmake_check_common_init_link_options`        |
|  -0.8% |    -1 | 0.4% | 118 → 117 | `cmake_check_common_init_link_directories`    |
|  -1.0% |    -1 | 0.3% |   98 → 97 | `cmake_check_common_cleanup`                  |
|  -4.0% |    -1 | 0.1% |   25 → 24 | `check_function_exists`                       |
|  -1.5% |    -1 | 0.2% |   67 → 66 | `curl_add_if`                                 |

##### Compilation

| Change | Delta |    % |     Count | Span          |
| -----: | ----: | ---: | --------: | ------------- |
|  -0.7% |    -1 | 0.4% | 141 → 140 | `try_compile` |

##### Script

| Change | Delta |    % |     Count | Span                                          |
| -----: | ----: | ---: | --------: | --------------------------------------------- |
|  -0.6% |    -2 | 1.0% | 332 → 330 | `message`                                     |
|  -3.3% |    -2 | 0.2% |   60 → 58 | `check_include_file`                          |
|  -0.7% |    -1 | 0.4% | 143 → 142 | `mark_as_advanced`                            |
|  -0.9% |    -1 | 0.3% | 108 → 107 | `option`                                      |
|  -0.9% |    -1 | 0.4% | 117 → 116 | `cmake_check_common_init_compile_args`        |
|  -0.8% |    -1 | 0.4% | 118 → 117 | `cmake_check_common_init_compile_flags`       |
|  -0.9% |    -1 | 0.4% | 117 → 116 | `cmake_check_common_init_include_directories` |
|  -0.8% |    -1 | 0.4% | 118 → 117 | `cmake_check_common_init_link_options`        |
|  -0.8% |    -1 | 0.4% | 118 → 117 | `cmake_check_common_init_link_directories`    |
|  -1.0% |    -1 | 0.3% |   98 → 97 | `cmake_check_common_cleanup`                  |
|  -4.0% |    -1 | 0.1% |   25 → 24 | `check_function_exists`                       |
|  -1.5% |    -1 | 0.2% |   67 → 66 | `curl_add_if`                                 |
