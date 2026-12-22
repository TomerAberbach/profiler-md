# CPU profile

Spent 6.88s in a 39m 3.14s recording (<0.01 cores busy on average).

| Category         |     % |    Time |
| ---------------- | ----: | ------: |
| Native           | 76.3% |   5.25s |
| Third-party      | 21.5% |   1.48s |
| Standard library |  1.9% | 130.0ms |
| Ours             |  0.3% |  20.0ms |

Paths starting with `./` or `../` are relative to `/src/protobuf/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 2.71s (39.4%) proxy at ../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29
│   └── 2.66s (38.7%, self 0.6%) _cc_library_impl at ../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24
│       ├── 1.14s (16.6%) _compile at ../output_base/external/rules_cc+/cc/private/cc_common.bzl:440
│       │   └── 1.12s (16.3%) compile at ../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96
│       │       ├── 600.0ms (8.7%, self 0.6%) _create_cc_compile_actions at 1071
│       │       │   ├── 80.0ms (1.2%, self 2.0% globally) create_cc_compile_action
│       │       │   └── 480.0ms (7.0%) 12 more callees, led by (4.5%) _create_pic_nopic_compile_source_actions at 1397
│       │       ├── 320.0ms (4.7%) _init_cc_compilation_context at ../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371
│       │       │   ├── 240.0ms (3.5%) create_compilation_context at ../output_base/external/rules_cc+/cc/private/cc_info.bzl:276
│       │       │   │   ├── 150.0ms (2.2%, self 0.7%) _merge_compilation_contexts at 410
│       │       │   │   │   └── 70.0ms (1.0%) _flat_depset at 396
│       │       │   │   │       └── 40.0ms (0.6%, self 2.3% globally) depset
│       │       │   │   └── 30.0ms (0.4%) create_header_info
│       │       │   └── 80.0ms (1.2%) 6 more callees, led by (0.3%) _compute_public_headers at 52
│       │       └── 200.0ms (2.9%) 9 more callees, led by (1.5%) setup_common_compile_build_variables at ../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186
│       ├── 710.0ms (10.3%) _create_linking_context_from_compilation_outputs at ../output_base/external/rules_cc+/cc/private/cc_common.bzl:347
│       │   └── 710.0ms (10.3%) create_linking_context_from_compilation_outputs at ../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28
│       │       ├── 630.0ms (9.2%) create_cc_link_actions at ../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44
│       │       │   └── 630.0ms (9.2%) 3 more callees, led by (5.5%) _create_no_pic_and_pic_static_libs_actions at 545
│       │       ├── 30.0ms (0.4%) same_package_label
│       │       └── 20.0ms (0.3%) depset
│       ├── 110.0ms (1.6%) _get_copts at ../output_base/external/rules_cc+/cc/common/cc_helper.bzl:867
│       │   ├── 20.0ms (0.3%) _is_enabled at ../output_base/external/rules_cc+/cc/private/cc_common.bzl:161
│       │   │   └── 20.0ms (0.3%, self 2.0% globally) is_enabled
│       │   └── 80.0ms (1.2%) 2 more callees, led by (1.0%) _expand_make_variables_for_copts at 850
│       └── 660.0ms (9.6%) 30 more callees, led by (1.2%) _get_linking_contexts_from_deps at ../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292
├── 1.25s (18.2%) _http_archive_impl at ../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194
│   ├── 1.10s (16.0%) download_and_extract
│   └── 120.0ms (1.7%) 4 more callees, led by (0.9%) patch at ../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143
├── 430.0ms (6.3%, self 2.8%) _resource_set at ../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462
│   └── 240.0ms (3.5%) max
├── 100.0ms (1.5%) (anonymous) at ../output_base/external/rules_rust+/rust/private/rust.bzl:1
│   ├── 40.0ms (0.6%) dedent at ../output_base/external/rules_rust+/rust/private/utils.bzl:425
│   └── 20.0ms (0.3%, self 1.5% globally) rule
├── … 60.0ms (0.9%, self 1.9% globally) download
├── … 40.0ms (0.6%, self 1.9% globally) cc_test
├── … 20.0ms (0.3%, self 1.5% globally) cc_library
├── 20.0ms (0.3%) (anonymous) at ../output_base/external/rules_kotlin+/kotlin/internal/BUILD.bazel:1
│   └── 20.0ms (0.3%, self 1.7% globally) glob
└── 2.25s (32.7%) 123 more root frames, led by (1.6%) (anonymous) at ../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1
```

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function                         | Location                                                                         |
| ----: | ------: | -------------------------------- | -------------------------------------------------------------------------------- |
| 16.0% |   1.10s | `download_and_extract`           | `<unknown>`                                                                      |
|  3.5% | 240.0ms | `max`                            | `<unknown>`                                                                      |
|  2.8% | 190.0ms | `_resource_set`                  | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462` |
|  2.3% | 160.0ms | `depset`                         | `<unknown>`                                                                      |
|  2.0% | 140.0ms | `create_cc_compile_action`       | `<unknown>`                                                                      |
|  2.0% | 140.0ms | `is_enabled`                     | `<unknown>`                                                                      |
|  1.9% | 130.0ms | `cc_test`                        | `<unknown>`                                                                      |
|  1.9% | 130.0ms | `download`                       | `<unknown>`                                                                      |
|  1.7% | 120.0ms | `glob`                           | `<unknown>`                                                                      |
|  1.5% | 100.0ms | `cc_library`                     | `<unknown>`                                                                      |
|  1.5% | 100.0ms | `rule`                           | `<unknown>`                                                                      |
|  1.3% |  90.0ms | `append`                         | `<unknown>`                                                                      |
|  1.3% |  90.0ms | `combine_cc_toolchain_variables` | `<unknown>`                                                                      |
|  1.3% |  90.0ms | `label`                          | `<unknown>`                                                                      |
|  1.3% |  90.0ms | `run`                            | `<unknown>`                                                                      |
|  1.3% |  90.0ms | `use_extension`                  | `<unknown>`                                                                      |
|  1.2% |  80.0ms | `get_link_args`                  | `<unknown>`                                                                      |
|  1.0% |  70.0ms | `cc_toolchain_variables`         | `<unknown>`                                                                      |
|  1.0% |  70.0ms | `label_list`                     | `<unknown>`                                                                      |
|  1.0% |  70.0ms | `toolchain`                      | `<unknown>`                                                                      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Native

|     % |    Time | Function                         | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 16.0% |   1.10s | `download_and_extract`           | `<unknown>` |
|  3.5% | 240.0ms | `max`                            | `<unknown>` |
|  2.3% | 160.0ms | `depset`                         | `<unknown>` |
|  2.0% | 140.0ms | `create_cc_compile_action`       | `<unknown>` |
|  2.0% | 140.0ms | `is_enabled`                     | `<unknown>` |
|  1.9% | 130.0ms | `cc_test`                        | `<unknown>` |
|  1.9% | 130.0ms | `download`                       | `<unknown>` |
|  1.7% | 120.0ms | `glob`                           | `<unknown>` |
|  1.5% | 100.0ms | `cc_library`                     | `<unknown>` |
|  1.5% | 100.0ms | `rule`                           | `<unknown>` |
|  1.3% |  90.0ms | `append`                         | `<unknown>` |
|  1.3% |  90.0ms | `combine_cc_toolchain_variables` | `<unknown>` |
|  1.3% |  90.0ms | `label`                          | `<unknown>` |
|  1.3% |  90.0ms | `run`                            | `<unknown>` |
|  1.3% |  90.0ms | `use_extension`                  | `<unknown>` |
|  1.2% |  80.0ms | `get_link_args`                  | `<unknown>` |
|  1.0% |  70.0ms | `cc_toolchain_variables`         | `<unknown>` |
|  1.0% |  70.0ms | `label_list`                     | `<unknown>` |
|  1.0% |  70.0ms | `toolchain`                      | `<unknown>` |
|  0.9% |  60.0ms | `alias`                          | `<unknown>` |

##### Third-party

|    % |    Time | Function                                   | Location                                                                               |
| ---: | ------: | ------------------------------------------ | -------------------------------------------------------------------------------------- |
| 2.8% | 190.0ms | `_resource_set`                            | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`       |
| 0.7% |  50.0ms | `_merge_compilation_contexts`              | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`                         |
| 0.7% |  50.0ms | `find_cc_toolchain`                        | `../output_base/external/rules_cc+/cc/find_cc_toolchain.bzl:63`                        |
| 0.6% |  40.0ms | `_cc_library_impl`                         | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`       |
| 0.6% |  40.0ms | `_create_cc_compile_actions`               | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`                |
| 0.6% |  40.0ms | `_create_compile_source_action`            | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`                |
| 0.6% |  40.0ms | `get_copts`                                | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365` |
| 0.4% |  30.0ms | `_find_potential_solib_parents`            | `../output_base/external/rules_cc+/cc/private/link/collect_solib_dirs.bzl:288`         |
| 0.4% |  30.0ms | `_get_linking_contexts_from_deps`          | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`                        |
| 0.4% |  30.0ms | `_tokenize`                                | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`                        |
| 0.4% |  30.0ms | `create_compilation_context`               | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`                         |
| 0.4% |  30.0ms | `create_linker_input`                      | `../output_base/external/rules_cc+/cc/private/link/create_linker_input.bzl:31`         |
| 0.3% |  20.0ms | `(anonymous)`                              | `../output_base/external/rules_rust+/rust/private/rust.bzl:1`                          |
| 0.3% |  20.0ms | `_check_no_repeated_srcs`                  | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:522`      |
| 0.3% |  20.0ms | `_create_action`                           | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`       |
| 0.3% |  20.0ms | `_create_pic_nopic_compile_source_actions` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397`                |
| 0.3% |  20.0ms | `_get_cc_flags_make_variable`              | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:783`                        |
| 0.3% |  20.0ms | `_get_linked_artifact`                     | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:512`          |
| 0.3% |  20.0ms | `_get_providers`                           | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:135`                        |
| 0.3% |  20.0ms | `_internal_toolchain_suite`                | `../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:107`      |

##### Standard library

|    % |   Time | Function                   | Location                                                                  |
| ---: | -----: | -------------------------- | ------------------------------------------------------------------------- |
| 0.4% | 30.0ms | `_http_archive_impl`       | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`  |
| 0.3% | 20.0ms | `(anonymous)`              | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1`    |
| 0.3% | 20.0ms | `get_default_canonical_id` | `../output_base/external/bazel_tools/tools/build_defs/repo/cache.bzl:39`  |
| 0.3% | 20.0ms | `read_user_netrc`          | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:497` |
| 0.1% | 10.0ms | `(anonymous)`              | `../output_base/external/bazel_tools/tools/build_defs/repo/cache.bzl:1`   |
| 0.1% | 10.0ms | `(anonymous)`              | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:1`                   |
| 0.1% | 10.0ms | `_get_current_os_name`     | `/virtual_builtins_bzl/common/python/py_internal.bzl:52`                  |
| 0.1% | 10.0ms | `_internal_exports`        | `/virtual_builtins_bzl/common/java/java_common.bzl:19`                    |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `download_and_extract` (`<unknown>`)

|      % |  Time | Caller               | Location                                                                 |
| -----: | ----: | -------------------- | ------------------------------------------------------------------------ |
| 100.0% | 1.10s | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `max` (`<unknown>`)

|      % |    Time | Caller          | Location                                                                         |
| -----: | ------: | --------------- | -------------------------------------------------------------------------------- |
| 100.0% | 240.0ms | `_resource_set` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462` |

##### `depset` (`<unknown>`)

|     % |   Time | Caller                                            | Location                                                                                                   |
| ----: | -----: | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 25.0% | 40.0ms | `_flat_depset`                                    | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:396`                                             |
| 18.8% | 30.0ms | `_merge_compilation_contexts`                     | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`                                             |
| 12.5% | 20.0ms | `create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |
|  6.3% | 10.0ms | `_collect_native_cc_libraries`                    | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:259`                                            |
|  6.3% | 10.0ms | `_init_cc_compilation_context`                    | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`                       |

##### `create_cc_compile_action` (`<unknown>`)

|     % |   Time | Caller                          | Location                                                                |
| ----: | -----: | ------------------------------- | ----------------------------------------------------------------------- |
| 57.1% | 80.0ms | `_create_cc_compile_actions`    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071` |
| 42.9% | 60.0ms | `_create_compile_source_action` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506` |

##### `is_enabled` (`<unknown>`)

|     % |   Time | Caller                       | Location                                                                            |
| ----: | -----: | ---------------------------- | ----------------------------------------------------------------------------------- |
| 21.4% | 30.0ms | `_is_enabled`                | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:161`                    |
| 14.3% | 20.0ms | `compile`                    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`               |
|  7.1% | 10.0ms | `_can_split_command_line`    | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:395`    |
|  7.1% | 10.0ms | `_create_cc_compile_actions` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`             |
|  7.1% | 10.0ms | `_enabled`                   | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:49` |

##### `cc_test` (`<unknown>`)

|      % |    Time | Caller    | Location                                              |
| -----: | ------: | --------- | ----------------------------------------------------- |
| 100.0% | 130.0ms | `cc_test` | `../output_base/external/rules_cc+/cc/cc_test.bzl:26` |

##### `download` (`<unknown>`)

|     % |   Time | Caller                        | Location                                                                 |
| ----: | -----: | ----------------------------- | ------------------------------------------------------------------------ |
| 46.2% | 60.0ms | `fetch_sdks_by_version`       | `../output_base/external/rules_go+/go/private/sdk.bzl:573`               |
| 38.5% | 50.0ms | `_download_patch`             | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73` |
| 15.4% | 20.0ms | `_buf_download_releases_impl` | `../output_base/external/rules_buf+/buf/internal/toolchain.bzl:99`       |

##### `glob` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                      |
| ----: | -----: | ------------- | ----------------------------------------------------------------------------- |
| 16.7% | 20.0ms | `(anonymous)` | `../output_base/external/rules_kotlin+/kotlin/internal/BUILD.bazel:1`         |
| 16.7% | 20.0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/settings/BUILD.bazel:1`             |
|  8.3% | 10.0ms | `(anonymous)` | `../output_base/external/apple_support+/constraints/BUILD:1`                  |
|  8.3% | 10.0ms | `(anonymous)` | `../output_base/external/bazel_tools/tools/res/BUILD:1`                       |
|  8.3% | 10.0ms | `(anonymous)` | `../output_base/external/com_google_protobuf_previous_release+/BUILD.bazel:1` |

##### `cc_library` (`<unknown>`)

|      % |    Time | Caller       | Location                                                 |
| -----: | ------: | ------------ | -------------------------------------------------------- |
| 100.0% | 100.0ms | `cc_library` | `../output_base/external/rules_cc+/cc/cc_library.bzl:18` |

##### `rule` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                      |
| ----: | -----: | ------------- | ----------------------------------------------------------------------------- |
| 20.0% | 20.0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/private/rust.bzl:1`                 |
| 20.0% | 20.0ms | `_Rule_build` | `../output_base/external/rules_python+/python/private/rule_builders.bzl:536`  |
| 10.0% | 10.0ms | `(anonymous)` | `../output_base/external/bazel_skylib+/rules/private/bzl_library.bzl:1`       |
| 10.0% | 10.0ms | `(anonymous)` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_toolchain.bzl:1`  |
| 10.0% | 10.0ms | `(anonymous)` | `../output_base/external/rules_cc+/cc/toolchains/impl/toolchain_config.bzl:1` |

##### `append` (`<unknown>`)

|     % |   Time | Caller                            | Location                                                              |
| ----: | -----: | --------------------------------- | --------------------------------------------------------------------- |
| 55.6% | 50.0ms | `_get_linking_contexts_from_deps` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`       |
| 11.1% | 10.0ms | `_normalize`                      | `../output_base/external/bazel_skylib+/lib/paths.bzl:100`             |
| 11.1% | 10.0ms | `_open_context`                   | `../output_base/external/rules_python+/python/private/version.bzl:55` |
| 11.1% | 10.0ms | `_tokenize`                       | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`       |
| 11.1% | 10.0ms | `bzl_library`                     | `../output_base/external/bazel_lib+/bzl_library.bzl:47`               |

##### `combine_cc_toolchain_variables` (`<unknown>`)

|     % |   Time | Caller                                 | Location                                                                               |
| ----: | -----: | -------------------------------------- | -------------------------------------------------------------------------------------- |
| 77.8% | 70.0ms | `setup_common_compile_build_variables` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186` |
| 22.2% | 20.0ms | `_create_compile_source_action`        | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`                |

##### `label` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                            |
| ----: | -----: | ------------- | ----------------------------------------------------------------------------------- |
| 22.2% | 20.0ms | `(anonymous)` | `../output_base/external/rules_python+/python/private/py_interpreter_program.bzl:1` |
| 22.2% | 20.0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/toolchain.bzl:1`                          |
| 11.1% | 10.0ms | `(anonymous)` | `../output_base/external/rules_buf++buf+rules_buf_toolchains/toolchain.bzl:1`       |
| 11.1% | 10.0ms | `(anonymous)` | `../output_base/external/rules_cc+/cc/toolchains/impl/toolchain_config.bzl:1`       |
| 11.1% | 10.0ms | `(anonymous)` | `../output_base/external/rules_java+/java/common/rules/java_binary.bzl:1`           |

##### `run` (`<unknown>`)

|      % |   Time | Caller           | Location                                                                         |
| -----: | -----: | ---------------- | -------------------------------------------------------------------------------- |
| 100.0% | 90.0ms | `_create_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |

##### `use_extension` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                |
| ----: | -----: | ------------- | ----------------------------------------------------------------------- |
| 33.3% | 30.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_rust/0.69.0/MODULE.bazel:1`      |
| 11.1% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/apple_support/1.24.1/MODULE.bazel:1`   |
| 11.1% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/gazelle/0.32.0/MODULE.bazel:1`         |
| 11.1% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_cc/0.0.6/MODULE.bazel:1`         |
| 11.1% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_jvm_external/6.9/MODULE.bazel:1` |

##### `get_link_args` (`<unknown>`)

|      % |   Time | Caller           | Location                                                                         |
| -----: | -----: | ---------------- | -------------------------------------------------------------------------------- |
| 100.0% | 80.0ms | `_create_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |

##### `cc_toolchain_variables` (`<unknown>`)

|     % |   Time | Caller                                           | Location                                                                               |
| ----: | -----: | ------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 42.9% | 30.0ms | `get_specific_compile_build_variables`           | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:264` |
| 28.6% | 20.0ms | `_create_action`                                 | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`       |
| 28.6% | 20.0ms | `_setup_common_compile_build_variables_internal` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:209` |

##### `label_list` (`<unknown>`)

|     % |   Time | Caller                | Location                                                                                 |
| ----: | -----: | --------------------- | ---------------------------------------------------------------------------------------- |
| 28.6% | 20.0ms | `(anonymous)`         | `../output_base/external/rules_java+/java/common/rules/java_package_configuration.bzl:1` |
| 28.6% | 20.0ms | `(anonymous)`         | `../output_base/external/rules_rust+/rust/private/clippy.bzl:1`                          |
| 14.3% | 10.0ms | `(anonymous)`         | `../output_base/external/rules_cc+/cc/private/rules_impl/objc_attrs.bzl:1`               |
| 14.3% | 10.0ms | `(anonymous)`         | `../output_base/external/rules_java+/java/common/rules/java_binary.bzl:1`                |
| 14.3% | 10.0ms | `_common_label_build` | `../output_base/external/rules_python+/python/private/attr_builders.bzl:86`              |

##### `toolchain` (`<unknown>`)

|     % |   Time | Caller                      | Location                                                                                                       |
| ----: | -----: | --------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 42.9% | 30.0ms | `declare_bazel_toolchains`  | `../output_base/external/rules_go+/go/private/go_toolchain.bzl:128`                                            |
| 14.3% | 10.0ms | `(anonymous)`               | `../output_base/external/bazel_lib++toolchains+copy_to_directory_toolchains/BUILD.bazel:1`                     |
| 14.3% | 10.0ms | `(anonymous)`               | `../output_base/external/rules_java++toolchains+remotejdk17_linux_aarch64_toolchain_config_repo/BUILD.bazel:1` |
| 14.3% | 10.0ms | `(anonymous)`               | `../output_base/external/rules_rust++rust+rust_toolchains/BUILD.bazel:1`                                       |
| 14.3% | 10.0ms | `_internal_toolchain_suite` | `../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:107`                              |

##### `alias` (`<unknown>`)

|     % |   Time | Caller                     | Location                                                                                                       |
| ----: | -----: | -------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 33.3% | 20.0ms | `(anonymous)`              | `./BUILD.bazel:1`                                                                                              |
| 33.3% | 20.0ms | `_config_setting_or_group` | `../output_base/external/bazel_skylib+/lib/selects.bzl:145`                                                    |
| 16.7% | 10.0ms | `(anonymous)`              | `../output_base/external/rules_java++toolchains+remotejdk11_linux_aarch64_toolchain_config_repo/BUILD.bazel:1` |
| 16.7% | 10.0ms | `(anonymous)`              | `../output_base/external/rules_java+/toolchains/BUILD:1`                                                       |

##### `_merge_compilation_contexts` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`)

|      % |   Time | Caller                       | Location                                                       |
| -----: | -----: | ---------------------------- | -------------------------------------------------------------- |
| 100.0% | 50.0ms | `create_compilation_context` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276` |

##### `find_cc_toolchain` (`../output_base/external/rules_cc+/cc/find_cc_toolchain.bzl:63`)

|      % |   Time | Caller             | Location                                                                         |
| -----: | -----: | ------------------ | -------------------------------------------------------------------------------- |
| 100.0% | 50.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`)

|      % |   Time | Caller  | Location                                                                                 |
| -----: | -----: | ------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 40.0ms | `proxy` | `../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29` |

##### `_create_cc_compile_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`)

|      % |   Time | Caller    | Location                                                              |
| -----: | -----: | --------- | --------------------------------------------------------------------- |
| 100.0% | 40.0ms | `compile` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96` |

##### `_create_compile_source_action` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`)

|      % |   Time | Caller                                     | Location                                                                |
| -----: | -----: | ------------------------------------------ | ----------------------------------------------------------------------- |
| 100.0% | 40.0ms | `_create_pic_nopic_compile_source_actions` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397` |

##### `get_copts` (`../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365`)

|      % |   Time | Caller                          | Location                                                                |
| -----: | -----: | ------------------------------- | ----------------------------------------------------------------------- |
| 100.0% | 40.0ms | `_create_compile_source_action` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506` |

##### `_find_potential_solib_parents` (`../output_base/external/rules_cc+/cc/private/link/collect_solib_dirs.bzl:288`)

|      % |   Time | Caller               | Location                                                                      |
| -----: | -----: | -------------------- | ----------------------------------------------------------------------------- |
| 100.0% | 30.0ms | `collect_solib_dirs` | `../output_base/external/rules_cc+/cc/private/link/collect_solib_dirs.bzl:23` |

##### `_get_linking_contexts_from_deps` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`)

|      % |   Time | Caller             | Location                                                                         |
| -----: | -----: | ------------------ | -------------------------------------------------------------------------------- |
| 100.0% | 30.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `_tokenize` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`)

|      % |   Time | Caller                             | Location                                                        |
| -----: | -----: | ---------------------------------- | --------------------------------------------------------------- |
| 100.0% | 30.0ms | `_expand_make_variables_for_copts` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:850` |

##### `create_compilation_context` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`)

|      % |   Time | Caller                         | Location                                                                             |
| -----: | -----: | ------------------------------ | ------------------------------------------------------------------------------------ |
| 100.0% | 30.0ms | `_init_cc_compilation_context` | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371` |

##### `create_linker_input` (`../output_base/external/rules_cc+/cc/private/link/create_linker_input.bzl:31`)

|     % |   Time | Caller                                            | Location                                                                                                   |
| ----: | -----: | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 66.7% | 20.0ms | `_build_linking_context_from_libraries`           | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:268`                                            |
| 33.3% | 10.0ms | `create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |

##### `_check_no_repeated_srcs` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:522`)

|      % |   Time | Caller             | Location                                                                         |
| -----: | -----: | ------------------ | -------------------------------------------------------------------------------- |
| 100.0% | 20.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `_create_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`)

|      % |   Time | Caller                 | Location                                                                        |
| -----: | -----: | ---------------------- | ------------------------------------------------------------------------------- |
| 100.0% | 20.0ms | `finalize_link_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25` |

##### `_create_pic_nopic_compile_source_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397`)

|      % |   Time | Caller                       | Location                                                                |
| -----: | -----: | ---------------------------- | ----------------------------------------------------------------------- |
| 100.0% | 20.0ms | `_create_cc_compile_actions` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071` |

##### `_get_cc_flags_make_variable` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:783`)

|      % |   Time | Caller             | Location                                                                         |
| -----: | -----: | ------------------ | -------------------------------------------------------------------------------- |
| 100.0% | 20.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `_get_linked_artifact` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:512`)

|     % |   Time | Caller                              | Location                                                                      |
| ----: | -----: | ----------------------------------- | ----------------------------------------------------------------------------- |
| 50.0% | 10.0ms | `_create_action_for_static_library` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613` |
| 50.0% | 10.0ms | `_create_dynamic_link_actions`      | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245` |

##### `_get_providers` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:135`)

|      % |   Time | Caller             | Location                                                                         |
| -----: | -----: | ------------------ | -------------------------------------------------------------------------------- |
| 100.0% | 20.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `_internal_toolchain_suite` (`../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:107`)

|      % |   Time | Caller               | Location                                                                         |
| -----: | -----: | -------------------- | -------------------------------------------------------------------------------- |
| 100.0% | 20.0ms | `py_toolchain_suite` | `../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:30` |

##### `get_default_canonical_id` (`../output_base/external/bazel_tools/tools/build_defs/repo/cache.bzl:39`)

|      % |   Time | Caller               | Location                                                                 |
| -----: | -----: | -------------------- | ------------------------------------------------------------------------ |
| 100.0% | 20.0ms | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `read_user_netrc` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:497`)

|      % |   Time | Caller     | Location                                                                  |
| -----: | -----: | ---------- | ------------------------------------------------------------------------- |
| 100.0% | 20.0ms | `get_auth` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:519` |

##### `_get_current_os_name` (`/virtual_builtins_bzl/common/python/py_internal.bzl:52`)

|      % |   Time | Caller   | Location                                                      |
| -----: | -----: | -------- | ------------------------------------------------------------- |
| 100.0% | 10.0ms | `lambda` | `/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:337` |

##### `_internal_exports` (`/virtual_builtins_bzl/common/java/java_common.bzl:19`)

|      % |   Time | Caller                     | Location                                                         |
| -----: | -----: | -------------------------- | ---------------------------------------------------------------- |
| 100.0% | 10.0ms | `get_internal_java_common` | `../output_base/external/rules_java+/java/private/native.bzl:20` |

### Total time

Functions with the most time spent within the function and its callees.

|     % |    Time | Function                                           | Location                                                                                                   |
| ----: | ------: | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 39.4% |   2.71s | `proxy`                                            | `../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`                   |
| 38.7% |   2.66s | `_cc_library_impl`                                 | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`                           |
| 18.2% |   1.25s | `_http_archive_impl`                               | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`                                   |
| 16.6% |   1.14s | `_compile`                                         | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`                                           |
| 16.3% |   1.12s | `compile`                                          | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`                                      |
| 16.0% |   1.10s | `download_and_extract`                             | `<unknown>`                                                                                                |
| 10.3% | 710.0ms | `_create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`                                           |
| 10.3% | 710.0ms | `create_linking_context_from_compilation_outputs`  | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |
|  9.2% | 630.0ms | `create_cc_link_actions`                           | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`                               |
|  8.7% | 600.0ms | `_create_cc_compile_actions`                       | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`                                    |
|  7.8% | 540.0ms | `link_action`                                      | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`                                 |
|  6.3% | 430.0ms | `_resource_set`                                    | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`                           |
|  6.1% | 420.0ms | `finalize_link_action`                             | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`                            |
|  5.5% | 380.0ms | `_create_action_for_static_library`                | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`                              |
|  5.5% | 380.0ms | `_create_no_pic_and_pic_static_libs_actions`       | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545`                              |
|  4.7% | 320.0ms | `_init_cc_compilation_context`                     | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`                       |
|  4.5% | 310.0ms | `_create_pic_nopic_compile_source_actions`         | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397`                                    |
|  4.2% | 290.0ms | `_create_compile_source_action`                    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`                                    |
|  3.8% | 260.0ms | `_create_action`                                   | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`                           |
|  3.5% | 240.0ms | `create_compilation_context`                       | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`                                             |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Native

|     % |    Time | Function                         | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 16.0% |   1.10s | `download_and_extract`           | `<unknown>` |
|  3.5% | 240.0ms | `max`                            | `<unknown>` |
|  2.3% | 160.0ms | `depset`                         | `<unknown>` |
|  2.0% | 140.0ms | `create_cc_compile_action`       | `<unknown>` |
|  2.0% | 140.0ms | `is_enabled`                     | `<unknown>` |
|  1.9% | 130.0ms | `cc_test`                        | `<unknown>` |
|  1.9% | 130.0ms | `download`                       | `<unknown>` |
|  1.7% | 120.0ms | `glob`                           | `<unknown>` |
|  1.5% | 100.0ms | `cc_library`                     | `<unknown>` |
|  1.5% | 100.0ms | `rule`                           | `<unknown>` |
|  1.3% |  90.0ms | `append`                         | `<unknown>` |
|  1.3% |  90.0ms | `combine_cc_toolchain_variables` | `<unknown>` |
|  1.3% |  90.0ms | `label`                          | `<unknown>` |
|  1.3% |  90.0ms | `run`                            | `<unknown>` |
|  1.3% |  90.0ms | `use_extension`                  | `<unknown>` |
|  1.2% |  80.0ms | `get_link_args`                  | `<unknown>` |
|  1.0% |  70.0ms | `cc_toolchain_variables`         | `<unknown>` |
|  1.0% |  70.0ms | `label_list`                     | `<unknown>` |
|  1.0% |  70.0ms | `toolchain`                      | `<unknown>` |
|  0.9% |  60.0ms | `alias`                          | `<unknown>` |

##### Third-party

|     % |    Time | Function                                           | Location                                                                                                   |
| ----: | ------: | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 39.4% |   2.71s | `proxy`                                            | `../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`                   |
| 38.7% |   2.66s | `_cc_library_impl`                                 | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`                           |
| 16.6% |   1.14s | `_compile`                                         | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`                                           |
| 16.3% |   1.12s | `compile`                                          | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`                                      |
| 10.3% | 710.0ms | `_create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`                                           |
| 10.3% | 710.0ms | `create_linking_context_from_compilation_outputs`  | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |
|  9.2% | 630.0ms | `create_cc_link_actions`                           | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`                               |
|  8.7% | 600.0ms | `_create_cc_compile_actions`                       | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`                                    |
|  7.8% | 540.0ms | `link_action`                                      | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`                                 |
|  6.3% | 430.0ms | `_resource_set`                                    | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`                           |
|  6.1% | 420.0ms | `finalize_link_action`                             | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`                            |
|  5.5% | 380.0ms | `_create_action_for_static_library`                | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`                              |
|  5.5% | 380.0ms | `_create_no_pic_and_pic_static_libs_actions`       | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545`                              |
|  4.7% | 320.0ms | `_init_cc_compilation_context`                     | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`                       |
|  4.5% | 310.0ms | `_create_pic_nopic_compile_source_actions`         | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397`                                    |
|  4.2% | 290.0ms | `_create_compile_source_action`                    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`                                    |
|  3.8% | 260.0ms | `_create_action`                                   | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`                           |
|  3.5% | 240.0ms | `create_compilation_context`                       | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`                                             |
|  3.3% | 230.0ms | `_create_dynamic_link_actions`                     | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`                              |
|  2.2% | 150.0ms | `_merge_compilation_contexts`                      | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`                                             |

##### Standard library

|     % |    Time | Function                               | Location                                                                                     |
| ----: | ------: | -------------------------------------- | -------------------------------------------------------------------------------------------- |
| 18.2% |   1.25s | `_http_archive_impl`                   | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`                     |
|  1.6% | 110.0ms | `(anonymous)`                          | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1`                       |
|  0.9% |  60.0ms | `patch`                                | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143`                    |
|  0.7% |  50.0ms | `_download_patch`                      | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73`                     |
|  0.7% |  50.0ms | `_get_memory_inefficient_command_line` | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:30`                                     |
|  0.6% |  40.0ms | `_get_environment_variables`           | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:33`                                     |
|  0.4% |  30.0ms | `_get_tool_for_action`                 | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:21`                                     |
|  0.4% |  30.0ms | `get_auth`                             | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:519`                    |
|  0.4% |  30.0ms | `read_user_netrc`                      | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:497`                    |
|  0.3% |  20.0ms | `_action_is_enabled`                   | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:27`                                     |
|  0.3% |  20.0ms | `_impl`                                | `/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:94`                                 |
|  0.3% |  20.0ms | `get_default_canonical_id`             | `../output_base/external/bazel_tools/tools/build_defs/repo/cache.bzl:39`                     |
|  0.3% |  20.0ms | `maybe`                                | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:310`                    |
|  0.1% |  10.0ms | `(anonymous)`                          | `../output_base/external/bazel_tools/tools/build_defs/repo/cache.bzl:1`                      |
|  0.1% |  10.0ms | `(anonymous)`                          | `../output_base/external/bazel_tools/tools/res/BUILD:1`                                      |
|  0.1% |  10.0ms | `(anonymous)`                          | `/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:1`                                  |
|  0.1% |  10.0ms | `(anonymous)`                          | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:1`                                      |
|  0.1% |  10.0ms | `_get_build_info_files`                | `../output_base/external/bazel_tools/tools/build_defs/build_info/bazel_cc_build_info.bzl:33` |
|  0.1% |  10.0ms | `_get_current_os_name`                 | `/virtual_builtins_bzl/common/python/py_internal.bzl:52`                                     |
|  0.1% |  10.0ms | `_impl`                                | `../output_base/external/bazel_tools/tools/build_defs/build_info/bazel_cc_build_info.bzl:46` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`)

|      % |  Time | Caller  | Location                                                                                 |
| -----: | ----: | ------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 2.66s | `proxy` | `../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29` |

##### `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`)

|      % |  Time | Caller             | Location                                                                         |
| -----: | ----: | ------------------ | -------------------------------------------------------------------------------- |
| 100.0% | 1.14s | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`)

|      % |  Time | Caller     | Location                                                         |
| -----: | ----: | ---------- | ---------------------------------------------------------------- |
| 100.0% | 1.12s | `_compile` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:440` |

##### `download_and_extract` (`<unknown>`)

|      % |  Time | Caller               | Location                                                                 |
| -----: | ----: | -------------------- | ------------------------------------------------------------------------ |
| 100.0% | 1.10s | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`)

|      % |    Time | Caller             | Location                                                                         |
| -----: | ------: | ------------------ | -------------------------------------------------------------------------------- |
| 100.0% | 710.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`)

|      % |    Time | Caller                                             | Location                                                         |
| -----: | ------: | -------------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% | 710.0ms | `_create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:347` |

##### `create_cc_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`)

|      % |    Time | Caller                                            | Location                                                                                                   |
| -----: | ------: | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 100.0% | 630.0ms | `create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |

##### `_create_cc_compile_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`)

|      % |    Time | Caller    | Location                                                              |
| -----: | ------: | --------- | --------------------------------------------------------------------- |
| 100.0% | 600.0ms | `compile` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96` |

##### `link_action` (`../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`)

|     % |    Time | Caller                              | Location                                                                      |
| ----: | ------: | ----------------------------------- | ----------------------------------------------------------------------------- |
| 68.5% | 370.0ms | `_create_action_for_static_library` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613` |
| 31.5% | 170.0ms | `_create_dynamic_link_actions`      | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245` |

##### `finalize_link_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`)

|      % |    Time | Caller        | Location                                                                   |
| -----: | ------: | ------------- | -------------------------------------------------------------------------- |
| 100.0% | 420.0ms | `link_action` | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25` |

##### `_create_action_for_static_library` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`)

|      % |    Time | Caller                                       | Location                                                                      |
| -----: | ------: | -------------------------------------------- | ----------------------------------------------------------------------------- |
| 100.0% | 380.0ms | `_create_no_pic_and_pic_static_libs_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545` |

##### `_create_no_pic_and_pic_static_libs_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545`)

|      % |    Time | Caller                   | Location                                                                     |
| -----: | ------: | ------------------------ | ---------------------------------------------------------------------------- |
| 100.0% | 380.0ms | `create_cc_link_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44` |

##### `_init_cc_compilation_context` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`)

|      % |    Time | Caller    | Location                                                              |
| -----: | ------: | --------- | --------------------------------------------------------------------- |
| 100.0% | 320.0ms | `compile` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96` |

##### `_create_pic_nopic_compile_source_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397`)

|      % |    Time | Caller                       | Location                                                                |
| -----: | ------: | ---------------------------- | ----------------------------------------------------------------------- |
| 100.0% | 310.0ms | `_create_cc_compile_actions` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071` |

##### `_create_compile_source_action` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`)

|      % |    Time | Caller                                     | Location                                                                |
| -----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------- |
| 100.0% | 290.0ms | `_create_pic_nopic_compile_source_actions` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397` |

##### `_create_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`)

|      % |    Time | Caller                 | Location                                                                        |
| -----: | ------: | ---------------------- | ------------------------------------------------------------------------------- |
| 100.0% | 260.0ms | `finalize_link_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25` |

##### `create_compilation_context` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`)

|      % |    Time | Caller                         | Location                                                                             |
| -----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------ |
| 100.0% | 240.0ms | `_init_cc_compilation_context` | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371` |

##### `max` (`<unknown>`)

|      % |    Time | Caller          | Location                                                                         |
| -----: | ------: | --------------- | -------------------------------------------------------------------------------- |
| 100.0% | 240.0ms | `_resource_set` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462` |

##### `_create_dynamic_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`)

|      % |    Time | Caller                   | Location                                                                     |
| -----: | ------: | ------------------------ | ---------------------------------------------------------------------------- |
| 100.0% | 230.0ms | `create_cc_link_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44` |

##### `depset` (`<unknown>`)

|     % |   Time | Caller                                            | Location                                                                                                   |
| ----: | -----: | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 25.0% | 40.0ms | `_flat_depset`                                    | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:396`                                             |
| 18.8% | 30.0ms | `_merge_compilation_contexts`                     | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`                                             |
| 12.5% | 20.0ms | `create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |
|  6.3% | 10.0ms | `_collect_native_cc_libraries`                    | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:259`                                            |
|  6.3% | 10.0ms | `_init_cc_compilation_context`                    | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`                       |

##### `_merge_compilation_contexts` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`)

|      % |    Time | Caller                       | Location                                                       |
| -----: | ------: | ---------------------------- | -------------------------------------------------------------- |
| 100.0% | 150.0ms | `create_compilation_context` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276` |

##### `create_cc_compile_action` (`<unknown>`)

|     % |   Time | Caller                          | Location                                                                |
| ----: | -----: | ------------------------------- | ----------------------------------------------------------------------- |
| 57.1% | 80.0ms | `_create_cc_compile_actions`    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071` |
| 42.9% | 60.0ms | `_create_compile_source_action` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506` |

##### `is_enabled` (`<unknown>`)

|     % |   Time | Caller                       | Location                                                                            |
| ----: | -----: | ---------------------------- | ----------------------------------------------------------------------------------- |
| 21.4% | 30.0ms | `_is_enabled`                | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:161`                    |
| 14.3% | 20.0ms | `compile`                    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`               |
|  7.1% | 10.0ms | `_can_split_command_line`    | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:395`    |
|  7.1% | 10.0ms | `_create_cc_compile_actions` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`             |
|  7.1% | 10.0ms | `_enabled`                   | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:49` |

##### `cc_test` (`<unknown>`)

|      % |    Time | Caller    | Location                                              |
| -----: | ------: | --------- | ----------------------------------------------------- |
| 100.0% | 130.0ms | `cc_test` | `../output_base/external/rules_cc+/cc/cc_test.bzl:26` |

##### `download` (`<unknown>`)

|     % |   Time | Caller                        | Location                                                                 |
| ----: | -----: | ----------------------------- | ------------------------------------------------------------------------ |
| 46.2% | 60.0ms | `fetch_sdks_by_version`       | `../output_base/external/rules_go+/go/private/sdk.bzl:573`               |
| 38.5% | 50.0ms | `_download_patch`             | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73` |
| 15.4% | 20.0ms | `_buf_download_releases_impl` | `../output_base/external/rules_buf+/buf/internal/toolchain.bzl:99`       |

##### `glob` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                      |
| ----: | -----: | ------------- | ----------------------------------------------------------------------------- |
| 16.7% | 20.0ms | `(anonymous)` | `../output_base/external/rules_kotlin+/kotlin/internal/BUILD.bazel:1`         |
| 16.7% | 20.0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/settings/BUILD.bazel:1`             |
|  8.3% | 10.0ms | `(anonymous)` | `../output_base/external/apple_support+/constraints/BUILD:1`                  |
|  8.3% | 10.0ms | `(anonymous)` | `../output_base/external/bazel_tools/tools/res/BUILD:1`                       |
|  8.3% | 10.0ms | `(anonymous)` | `../output_base/external/com_google_protobuf_previous_release+/BUILD.bazel:1` |

##### `cc_library` (`<unknown>`)

|      % |    Time | Caller       | Location                                                 |
| -----: | ------: | ------------ | -------------------------------------------------------- |
| 100.0% | 100.0ms | `cc_library` | `../output_base/external/rules_cc+/cc/cc_library.bzl:18` |

##### `rule` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                      |
| ----: | -----: | ------------- | ----------------------------------------------------------------------------- |
| 20.0% | 20.0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/private/rust.bzl:1`                 |
| 20.0% | 20.0ms | `_Rule_build` | `../output_base/external/rules_python+/python/private/rule_builders.bzl:536`  |
| 10.0% | 10.0ms | `(anonymous)` | `../output_base/external/bazel_skylib+/rules/private/bzl_library.bzl:1`       |
| 10.0% | 10.0ms | `(anonymous)` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_toolchain.bzl:1`  |
| 10.0% | 10.0ms | `(anonymous)` | `../output_base/external/rules_cc+/cc/toolchains/impl/toolchain_config.bzl:1` |

##### `append` (`<unknown>`)

|     % |   Time | Caller                            | Location                                                              |
| ----: | -----: | --------------------------------- | --------------------------------------------------------------------- |
| 55.6% | 50.0ms | `_get_linking_contexts_from_deps` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`       |
| 11.1% | 10.0ms | `_normalize`                      | `../output_base/external/bazel_skylib+/lib/paths.bzl:100`             |
| 11.1% | 10.0ms | `_open_context`                   | `../output_base/external/rules_python+/python/private/version.bzl:55` |
| 11.1% | 10.0ms | `_tokenize`                       | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`       |
| 11.1% | 10.0ms | `bzl_library`                     | `../output_base/external/bazel_lib+/bzl_library.bzl:47`               |

##### `combine_cc_toolchain_variables` (`<unknown>`)

|     % |   Time | Caller                                 | Location                                                                               |
| ----: | -----: | -------------------------------------- | -------------------------------------------------------------------------------------- |
| 77.8% | 70.0ms | `setup_common_compile_build_variables` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186` |
| 22.2% | 20.0ms | `_create_compile_source_action`        | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`                |

##### `label` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                            |
| ----: | -----: | ------------- | ----------------------------------------------------------------------------------- |
| 22.2% | 20.0ms | `(anonymous)` | `../output_base/external/rules_python+/python/private/py_interpreter_program.bzl:1` |
| 22.2% | 20.0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/toolchain.bzl:1`                          |
| 11.1% | 10.0ms | `(anonymous)` | `../output_base/external/rules_buf++buf+rules_buf_toolchains/toolchain.bzl:1`       |
| 11.1% | 10.0ms | `(anonymous)` | `../output_base/external/rules_cc+/cc/toolchains/impl/toolchain_config.bzl:1`       |
| 11.1% | 10.0ms | `(anonymous)` | `../output_base/external/rules_java+/java/common/rules/java_binary.bzl:1`           |

##### `run` (`<unknown>`)

|      % |   Time | Caller           | Location                                                                         |
| -----: | -----: | ---------------- | -------------------------------------------------------------------------------- |
| 100.0% | 90.0ms | `_create_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |

##### `use_extension` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                |
| ----: | -----: | ------------- | ----------------------------------------------------------------------- |
| 33.3% | 30.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_rust/0.69.0/MODULE.bazel:1`      |
| 11.1% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/apple_support/1.24.1/MODULE.bazel:1`   |
| 11.1% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/gazelle/0.32.0/MODULE.bazel:1`         |
| 11.1% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_cc/0.0.6/MODULE.bazel:1`         |
| 11.1% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_jvm_external/6.9/MODULE.bazel:1` |

##### `get_link_args` (`<unknown>`)

|      % |   Time | Caller           | Location                                                                         |
| -----: | -----: | ---------------- | -------------------------------------------------------------------------------- |
| 100.0% | 80.0ms | `_create_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |

##### `cc_toolchain_variables` (`<unknown>`)

|     % |   Time | Caller                                           | Location                                                                               |
| ----: | -----: | ------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 42.9% | 30.0ms | `get_specific_compile_build_variables`           | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:264` |
| 28.6% | 20.0ms | `_create_action`                                 | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`       |
| 28.6% | 20.0ms | `_setup_common_compile_build_variables_internal` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:209` |

##### `label_list` (`<unknown>`)

|     % |   Time | Caller                | Location                                                                                 |
| ----: | -----: | --------------------- | ---------------------------------------------------------------------------------------- |
| 28.6% | 20.0ms | `(anonymous)`         | `../output_base/external/rules_java+/java/common/rules/java_package_configuration.bzl:1` |
| 28.6% | 20.0ms | `(anonymous)`         | `../output_base/external/rules_rust+/rust/private/clippy.bzl:1`                          |
| 14.3% | 10.0ms | `(anonymous)`         | `../output_base/external/rules_cc+/cc/private/rules_impl/objc_attrs.bzl:1`               |
| 14.3% | 10.0ms | `(anonymous)`         | `../output_base/external/rules_java+/java/common/rules/java_binary.bzl:1`                |
| 14.3% | 10.0ms | `_common_label_build` | `../output_base/external/rules_python+/python/private/attr_builders.bzl:86`              |

##### `toolchain` (`<unknown>`)

|     % |   Time | Caller                      | Location                                                                                                       |
| ----: | -----: | --------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 42.9% | 30.0ms | `declare_bazel_toolchains`  | `../output_base/external/rules_go+/go/private/go_toolchain.bzl:128`                                            |
| 14.3% | 10.0ms | `(anonymous)`               | `../output_base/external/bazel_lib++toolchains+copy_to_directory_toolchains/BUILD.bazel:1`                     |
| 14.3% | 10.0ms | `(anonymous)`               | `../output_base/external/rules_java++toolchains+remotejdk17_linux_aarch64_toolchain_config_repo/BUILD.bazel:1` |
| 14.3% | 10.0ms | `(anonymous)`               | `../output_base/external/rules_rust++rust+rust_toolchains/BUILD.bazel:1`                                       |
| 14.3% | 10.0ms | `_internal_toolchain_suite` | `../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:107`                              |

##### `alias` (`<unknown>`)

|     % |   Time | Caller                     | Location                                                                                                       |
| ----: | -----: | -------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 33.3% | 20.0ms | `(anonymous)`              | `./BUILD.bazel:1`                                                                                              |
| 33.3% | 20.0ms | `_config_setting_or_group` | `../output_base/external/bazel_skylib+/lib/selects.bzl:145`                                                    |
| 16.7% | 10.0ms | `(anonymous)`              | `../output_base/external/rules_java++toolchains+remotejdk11_linux_aarch64_toolchain_config_repo/BUILD.bazel:1` |
| 16.7% | 10.0ms | `(anonymous)`              | `../output_base/external/rules_java+/toolchains/BUILD:1`                                                       |

##### `patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143`)

|      % |   Time | Caller               | Location                                                                 |
| -----: | -----: | -------------------- | ------------------------------------------------------------------------ |
| 100.0% | 60.0ms | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `_download_patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73`)

|      % |   Time | Caller  | Location                                                                  |
| -----: | -----: | ------- | ------------------------------------------------------------------------- |
| 100.0% | 50.0ms | `patch` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143` |

##### `_get_memory_inefficient_command_line` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:30`)

|      % |   Time | Caller                                 | Location                                                         |
| -----: | -----: | -------------------------------------- | ---------------------------------------------------------------- |
| 100.0% | 50.0ms | `_get_memory_inefficient_command_line` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:167` |

##### `_get_environment_variables` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:33`)

|      % |   Time | Caller           | Location                                                                         |
| -----: | -----: | ---------------- | -------------------------------------------------------------------------------- |
| 100.0% | 40.0ms | `_create_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |

##### `_get_tool_for_action` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:21`)

|      % |   Time | Caller                 | Location                                                                        |
| -----: | -----: | ---------------------- | ------------------------------------------------------------------------------- |
| 100.0% | 30.0ms | `finalize_link_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25` |

##### `get_auth` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:519`)

|      % |   Time | Caller               | Location                                                                 |
| -----: | -----: | -------------------- | ------------------------------------------------------------------------ |
| 100.0% | 30.0ms | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `read_user_netrc` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:497`)

|      % |   Time | Caller     | Location                                                                  |
| -----: | -----: | ---------- | ------------------------------------------------------------------------- |
| 100.0% | 30.0ms | `get_auth` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:519` |

##### `_action_is_enabled` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:27`)

|      % |   Time | Caller        | Location                                                                   |
| -----: | -----: | ------------- | -------------------------------------------------------------------------- |
| 100.0% | 20.0ms | `link_action` | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25` |

##### `get_default_canonical_id` (`../output_base/external/bazel_tools/tools/build_defs/repo/cache.bzl:39`)

|      % |   Time | Caller               | Location                                                                 |
| -----: | -----: | -------------------- | ------------------------------------------------------------------------ |
| 100.0% | 20.0ms | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `maybe` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:310`)

|      % |   Time | Caller                     | Location                                                        |
| -----: | -----: | -------------------------- | --------------------------------------------------------------- |
| 100.0% | 20.0ms | `rust_register_toolchains` | `../output_base/external/rules_rust+/rust/repositories.bzl:144` |

##### `_get_build_info_files` (`../output_base/external/bazel_tools/tools/build_defs/build_info/bazel_cc_build_info.bzl:33`)

|      % |   Time | Caller  | Location                                                                                     |
| -----: | -----: | ------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 10.0ms | `_impl` | `../output_base/external/bazel_tools/tools/build_defs/build_info/bazel_cc_build_info.bzl:46` |

##### `_get_current_os_name` (`/virtual_builtins_bzl/common/python/py_internal.bzl:52`)

|      % |   Time | Caller   | Location                                                      |
| -----: | -----: | -------- | ------------------------------------------------------------- |
| 100.0% | 10.0ms | `lambda` | `/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:337` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)

|     % |   Time | Callee             | Location                                                                         |
| ----: | -----: | ------------------ | -------------------------------------------------------------------------------- |
| 98.2% |  2.66s | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |
|  1.1% | 30.0ms | `_impl`            | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_binary_impl.bzl:843` |

##### `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`)

|     % |    Time | Callee                                             | Location                                                         |
| ----: | ------: | -------------------------------------------------- | ---------------------------------------------------------------- |
| 42.9% |   1.14s | `_compile`                                         | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:440` |
| 26.7% | 710.0ms | `_create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:347` |
|  4.1% | 110.0ms | `_get_copts`                                       | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:867`  |
|  3.0% |  80.0ms | `_get_linking_contexts_from_deps`                  | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`  |
|  2.6% |  70.0ms | `_get_cc_flags_make_variable`                      | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:783`  |

##### `_http_archive_impl` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`)

|     % |   Time | Callee                     | Location                                                                  |
| ----: | -----: | -------------------------- | ------------------------------------------------------------------------- |
| 88.0% |  1.10s | `download_and_extract`     | `<unknown>`                                                               |
|  4.8% | 60.0ms | `patch`                    | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143` |
|  2.4% | 30.0ms | `get_auth`                 | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:519` |
|  1.6% | 20.0ms | `get_default_canonical_id` | `../output_base/external/bazel_tools/tools/build_defs/repo/cache.bzl:39`  |
|  0.8% | 10.0ms | `struct`                   | `<unknown>`                                                               |

##### `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`)

|     % |   Time | Callee              | Location                                                              |
| ----: | -----: | ------------------- | --------------------------------------------------------------------- |
| 98.2% |  1.12s | `compile`           | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96` |
|  1.8% | 20.0ms | `check_private_api` | `<unknown>`                                                           |

##### `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`)

|     % |    Time | Callee                                 | Location                                                                               |
| ----: | ------: | -------------------------------------- | -------------------------------------------------------------------------------------- |
| 53.6% | 600.0ms | `_create_cc_compile_actions`           | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`                |
| 28.6% | 320.0ms | `_init_cc_compilation_context`         | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`   |
|  8.9% | 100.0ms | `setup_common_compile_build_variables` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186` |
|  1.8% |  20.0ms | `create_compilation_outputs_internal`  | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_outputs.bzl:46`   |
|  1.8% |  20.0ms | `is_enabled`                           | `<unknown>`                                                                            |

##### `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`)

|      % |    Time | Callee                                            | Location                                                                                                   |
| -----: | ------: | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 100.0% | 710.0ms | `create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |

##### `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`)

|     % |    Time | Callee                   | Location                                                                       |
| ----: | ------: | ------------------------ | ------------------------------------------------------------------------------ |
| 88.7% | 630.0ms | `create_cc_link_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`   |
|  4.2% |  30.0ms | `same_package_label`     | `<unknown>`                                                                    |
|  2.8% |  20.0ms | `depset`                 | `<unknown>`                                                                    |
|  1.4% |  10.0ms | `actions2ctx_cheat`      | `<unknown>`                                                                    |
|  1.4% |  10.0ms | `create_linker_input`    | `../output_base/external/rules_cc+/cc/private/link/create_linker_input.bzl:31` |

##### `create_cc_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`)

|     % |    Time | Callee                                       | Location                                                                      |
| ----: | ------: | -------------------------------------------- | ----------------------------------------------------------------------------- |
| 60.3% | 380.0ms | `_create_no_pic_and_pic_static_libs_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545` |
| 36.5% | 230.0ms | `_create_dynamic_link_actions`               | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245` |
|  3.2% |  20.0ms | `list`                                       | `<unknown>`                                                                   |

##### `_create_cc_compile_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`)

|     % |    Time | Callee                                     | Location                                                                               |
| ----: | ------: | ------------------------------------------ | -------------------------------------------------------------------------------------- |
| 51.7% | 310.0ms | `_create_pic_nopic_compile_source_actions` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397`                |
| 13.3% |  80.0ms | `create_cc_compile_action`                 | `<unknown>`                                                                            |
|  6.7% |  40.0ms | `_calculate_output_name_map_by_type`       | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:2161`                |
|  5.0% |  30.0ms | `_get_compile_output_file`                 | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:2143`                |
|  3.3% |  20.0ms | `get_copts`                                | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365` |

##### `link_action` (`../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`)

|     % |    Time | Callee                       | Location                                                                        |
| ----: | ------: | ---------------------------- | ------------------------------------------------------------------------------- |
| 77.8% | 420.0ms | `finalize_link_action`       | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25` |
|  7.4% |  40.0ms | `bool`                       | `<unknown>`                                                                     |
|  3.7% |  20.0ms | `_action_is_enabled`         | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:27`                        |
|  3.7% |  20.0ms | `_map_linkstamps_to_outputs` | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:244`     |
|  1.9% |  10.0ms | `dynamic_library_soname`     | `<unknown>`                                                                     |

##### `_resource_set` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`)

|     % |    Time | Callee | Location    |
| ----: | ------: | ------ | ----------- |
| 55.8% | 240.0ms | `max`  | `<unknown>` |

##### `finalize_link_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`)

|     % |    Time | Callee                 | Location                                                                         |
| ----: | ------: | ---------------------- | -------------------------------------------------------------------------------- |
| 61.9% | 260.0ms | `_create_action`       | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |
|  9.5% |  40.0ms | `collect_solib_dirs`   | `../output_base/external/rules_cc+/cc/private/link/collect_solib_dirs.bzl:23`    |
|  7.1% |  30.0ms | `_get_tool_for_action` | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:21`                         |
|  2.4% |  10.0ms | `_need_whole_archive`  | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:420` |
|  2.4% |  10.0ms | `actions2ctx_cheat`    | `<unknown>`                                                                      |

##### `_create_action_for_static_library` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`)

|     % |    Time | Callee                 | Location                                                                      |
| ----: | ------: | ---------------------- | ----------------------------------------------------------------------------- |
| 97.4% | 370.0ms | `link_action`          | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`    |
|  2.6% |  10.0ms | `_get_linked_artifact` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:512` |

##### `_create_no_pic_and_pic_static_libs_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545`)

|      % |    Time | Callee                              | Location                                                                      |
| -----: | ------: | ----------------------------------- | ----------------------------------------------------------------------------- |
| 100.0% | 380.0ms | `_create_action_for_static_library` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613` |

##### `_init_cc_compilation_context` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`)

|     % |    Time | Callee                       | Location                                                                             |
| ----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------ |
| 75.0% | 240.0ms | `create_compilation_context` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`                       |
|  6.3% |  20.0ms | `_compute_public_headers`    | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:52`  |
|  6.3% |  20.0ms | `_include_dir`               | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:29`  |
|  3.1% |  10.0ms | `_generates_header_module`   | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:164` |
|  3.1% |  10.0ms | `depset`                     | `<unknown>`                                                                          |

##### `_create_pic_nopic_compile_source_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397`)

|     % |    Time | Callee                          | Location                                                                |
| ----: | ------: | ------------------------------- | ----------------------------------------------------------------------- |
| 93.5% | 290.0ms | `_create_compile_source_action` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506` |

##### `_create_compile_source_action` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`)

|     % |   Time | Callee                                 | Location                                                                               |
| ----: | -----: | -------------------------------------- | -------------------------------------------------------------------------------------- |
| 20.7% | 60.0ms | `create_cc_compile_action`             | `<unknown>`                                                                            |
| 17.2% | 50.0ms | `get_copts`                            | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365` |
| 13.8% | 40.0ms | `get_specific_compile_build_variables` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:264` |
| 10.3% | 30.0ms | `_maybe_declare_dotd_file`             | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:2213`                |
| 10.3% | 30.0ms | `get_artifact_name_for_category`       | `<unknown>`                                                                            |

##### `_create_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`)

|     % |   Time | Callee                       | Location                                                                         |
| ----: | -----: | ---------------------------- | -------------------------------------------------------------------------------- |
| 34.6% | 90.0ms | `run`                        | `<unknown>`                                                                      |
| 30.8% | 80.0ms | `get_link_args`              | `<unknown>`                                                                      |
| 15.4% | 40.0ms | `_get_environment_variables` | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:33`                         |
|  7.7% | 20.0ms | `cc_toolchain_variables`     | `<unknown>`                                                                      |
|  3.8% | 10.0ms | `_can_split_command_line`    | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:395` |

##### `create_compilation_context` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`)

|     % |    Time | Callee                        | Location                                                       |
| ----: | ------: | ----------------------------- | -------------------------------------------------------------- |
| 62.5% | 150.0ms | `_merge_compilation_contexts` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410` |
| 12.5% |  30.0ms | `create_header_info`          | `<unknown>`                                                    |
|  8.3% |  20.0ms | `_normalize_paths`            | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:271` |
|  4.2% |  10.0ms | `depset`                      | `<unknown>`                                                    |

##### `_create_dynamic_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`)

|     % |    Time | Callee                               | Location                                                                      |
| ----: | ------: | ------------------------------------ | ----------------------------------------------------------------------------- |
| 73.9% | 170.0ms | `link_action`                        | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`    |
| 13.0% |  30.0ms | `_construct_dynamic_library_to_link` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:470` |
| 13.0% |  30.0ms | `_get_linked_artifact`               | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:512` |

##### `_merge_compilation_contexts` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`)

|     % |   Time | Callee         | Location                                                       |
| ----: | -----: | -------------- | -------------------------------------------------------------- |
| 46.7% | 70.0ms | `_flat_depset` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:396` |
| 20.0% | 30.0ms | `depset`       | `<unknown>`                                                    |

##### `(anonymous)` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1`)

|     % |   Time | Callee                    | Location    |
| ----: | -----: | ------------------------- | ----------- |
| 27.3% | 30.0ms | `string`                  | `<unknown>` |
| 18.2% | 20.0ms | `repository_rule`         | `<unknown>` |
|  9.1% | 10.0ms | `int`                     | `<unknown>` |
|  9.1% | 10.0ms | `string_dict`             | `<unknown>` |
|  9.1% | 10.0ms | `string_keyed_label_dict` | `<unknown>` |

##### `patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143`)

|     % |   Time | Callee            | Location                                                                 |
| ----: | -----: | ----------------- | ------------------------------------------------------------------------ |
| 83.3% | 50.0ms | `_download_patch` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73` |
| 16.7% | 10.0ms | `len`             | `<unknown>`                                                              |

##### `_download_patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73`)

|      % |   Time | Callee     | Location    |
| -----: | -----: | ---------- | ----------- |
| 100.0% | 50.0ms | `download` | `<unknown>` |

##### `_get_memory_inefficient_command_line` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:30`)

|      % |   Time | Callee                                | Location    |
| -----: | -----: | ------------------------------------- | ----------- |
| 100.0% | 50.0ms | `get_memory_inefficient_command_line` | `<unknown>` |

##### `_get_environment_variables` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:33`)

|      % |   Time | Callee                      | Location    |
| -----: | -----: | --------------------------- | ----------- |
| 100.0% | 40.0ms | `get_environment_variables` | `<unknown>` |

##### `_get_tool_for_action` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:21`)

|      % |   Time | Callee                | Location    |
| -----: | -----: | --------------------- | ----------- |
| 100.0% | 30.0ms | `get_tool_for_action` | `<unknown>` |

##### `get_auth` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:519`)

|      % |   Time | Callee            | Location                                                                  |
| -----: | -----: | ----------------- | ------------------------------------------------------------------------- |
| 100.0% | 30.0ms | `read_user_netrc` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:497` |

##### `read_user_netrc` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:497`)

|     % |   Time | Callee | Location    |
| ----: | -----: | ------ | ----------- |
| 33.3% | 10.0ms | `path` | `<unknown>` |

##### `_action_is_enabled` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:27`)

|      % |   Time | Callee              | Location    |
| -----: | -----: | ------------------- | ----------- |
| 100.0% | 20.0ms | `action_is_enabled` | `<unknown>` |

##### `_impl` (`/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:94`)

|     % |   Time | Callee   | Location                                                      |
| ----: | -----: | -------- | ------------------------------------------------------------- |
| 50.0% | 10.0ms | `lambda` | `/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:337` |
| 50.0% | 10.0ms | `update` | `<unknown>`                                                   |

##### `maybe` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:310`)

|      % |   Time | Callee                | Location                                                         |
| -----: | -----: | --------------------- | ---------------------------------------------------------------- |
| 100.0% | 20.0ms | `rust_repository_set` | `../output_base/external/rules_rust+/rust/repositories.bzl:1192` |

##### `(anonymous)` (`../output_base/external/bazel_tools/tools/res/BUILD:1`)

|      % |   Time | Callee | Location    |
| -----: | -----: | ------ | ----------- |
| 100.0% | 10.0ms | `glob` | `<unknown>` |

##### `(anonymous)` (`/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:1`)

|      % |   Time | Callee            | Location    |
| -----: | -----: | ----------------- | ----------- |
| 100.0% | 10.0ms | `exec_transition` | `<unknown>` |

##### `_get_build_info_files` (`../output_base/external/bazel_tools/tools/build_defs/build_info/bazel_cc_build_info.bzl:33`)

|      % |   Time | Callee    | Location    |
| -----: | -----: | --------- | ----------- |
| 100.0% | 10.0ms | `symlink` | `<unknown>` |

##### `_impl` (`../output_base/external/bazel_tools/tools/build_defs/build_info/bazel_cc_build_info.bzl:46`)

|      % |   Time | Callee                  | Location                                                                                     |
| -----: | -----: | ----------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 10.0ms | `_get_build_info_files` | `../output_base/external/bazel_tools/tools/build_defs/build_info/bazel_cc_build_info.bzl:33` |

## Hottest call stacks

Call stacks with the most time spent in their leaf frame.

|     % |    Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 16.0% |   1.10s | `download_and_extract` ← `_http_archive_impl` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  3.5% | 240.0ms | `max` ← `_resource_set` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  1.2% |  80.0ms | `create_cc_compile_action` ← `_create_cc_compile_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`) ← `compile` (96) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  1.0% |  70.0ms | `combine_cc_toolchain_variables` ← `setup_common_compile_build_variables` (`../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186`) ← `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                               |
|  1.0% |  70.0ms | `get_link_args` ← `_create_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`) ← `finalize_link_action` (25) ← `link_action` (`../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`) ← `_create_action_for_static_library` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`) ← `_create_no_pic_and_pic_static_libs_actions` (545) ← `create_cc_link_actions` (44) ← `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`) ← `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`) |
|  0.9% |  60.0ms | `create_cc_compile_action` ← `_create_compile_source_action` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`) ← `_create_pic_nopic_compile_source_actions` (1397) ← `_create_cc_compile_actions` (1071) ← `compile` (96) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.9% |  60.0ms | `download` ← `fetch_sdks_by_version` (`../output_base/external/rules_go+/go/private/sdk.bzl:573`) ← `get_sdks_by_version_cached` (`../output_base/external/rules_go+/go/private/extensions.bzl:205`) ← `_download_sdk` (439) ← `_go_sdk_impl` (153)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.7% |  50.0ms | `_merge_compilation_contexts` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`) ← `create_compilation_context` (276) ← `_init_cc_compilation_context` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`) ← `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                      |
|  0.7% |  50.0ms | `append` ← `_get_linking_contexts_from_deps` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.7% |  50.0ms | `download` ← `_download_patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73`) ← `patch` (143) ← `_http_archive_impl` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.7% |  50.0ms | `find_cc_toolchain` (`../output_base/external/rules_cc+/cc/find_cc_toolchain.bzl:63`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  0.7% |  50.0ms | `get_memory_inefficient_command_line` ← `_get_memory_inefficient_command_line` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:30`) ← `_get_memory_inefficient_command_line` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:167`) ← `_get_cc_flags_make_variable` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:783`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                              |
|  0.7% |  50.0ms | `run` ← `_create_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`) ← `finalize_link_action` (25) ← `link_action` (`../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`) ← `_create_dynamic_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`) ← `create_cc_link_actions` (44) ← `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`) ← `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                     |
|  0.6% |  40.0ms | `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  0.6% |  40.0ms | `_create_cc_compile_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`) ← `compile` (96) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  0.6% |  40.0ms | `_create_compile_source_action` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`) ← `_create_pic_nopic_compile_source_actions` (1397) ← `_create_cc_compile_actions` (1071) ← `compile` (96) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  0.6% |  40.0ms | `bool` ← `link_action` (`../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`) ← `_create_action_for_static_library` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`) ← `_create_no_pic_and_pic_static_libs_actions` (545) ← `create_cc_link_actions` (44) ← `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`) ← `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                              |
|  0.6% |  40.0ms | `cc_test` ← `cc_test` (`../output_base/external/rules_cc+/cc/cc_test.bzl:26`) ← `(anonymous)` (`../output_base/external/abseil-cpp+/absl/strings/BUILD.bazel:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.6% |  40.0ms | `cc_toolchain_features` ← `_cc_toolchain_features` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:696`) ← `get_cc_toolchain_provider` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_toolchain_provider_helper.bzl:170`) ← `_cc_toolchain_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_toolchain.bzl:171`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.6% |  40.0ms | `depset` ← `_flat_depset` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:396`) ← `_merge_compilation_contexts` (410) ← `create_compilation_context` (276) ← `_init_cc_compilation_context` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`) ← `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                    |
