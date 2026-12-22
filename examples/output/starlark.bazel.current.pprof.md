# CPU profile

Spent 9.79s in a 39m 46.25s recording (<0.01 cores busy on average).

| Category         |     % |   Time |
| ---------------- | ----: | -----: |
| Native           | 81.9% |  8.02s |
| Third-party      | 17.0% |  1.66s |
| Standard library |  0.9% | 90.0ms |
| Ours             |  0.2% | 20.0ms |

Paths starting with `./` or `../` are relative to `/src/protobuf/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 4.84s (49.4%) _http_archive_impl at ../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194
│   ├── 4.58s (46.8%) download_and_extract
│   └── 230.0ms (2.3%) patch at ../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143
│       ├── 110.0ms (1.1%) patch
│       └── 90.0ms (0.9%) _download_patch at 73
│           └── 90.0ms (0.9%) download
├── 2.36s (24.1%) proxy at ../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29
│   └── 2.30s (23.5%, self 0.5%) _cc_library_impl at ../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24
│       ├── 940.0ms (9.6%) _compile at ../output_base/external/rules_cc+/cc/private/cc_common.bzl:440
│       │   └── 930.0ms (9.5%) compile at ../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96
│       │       ├── 470.0ms (4.8%) _create_cc_compile_actions at 1071
│       │       │   ├── 280.0ms (2.9%) _create_pic_nopic_compile_source_actions at 1397
│       │       │   │   └── 270.0ms (2.8%) _create_compile_source_action at 1506
│       │       │   │       ├── 150.0ms (1.5%, self 2.1% globally) create_cc_compile_action
│       │       │   │       └── 90.0ms (0.9%) 4 more callees, led by (0.4%) get_copts at ../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365
│       │       │   └── 160.0ms (1.6%) 8 more callees, led by (0.6%) create_cc_compile_action
│       │       ├── 300.0ms (3.1%) _init_cc_compilation_context at ../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371
│       │       │   └── 270.0ms (2.8%) 5 more callees, led by (1.4%) create_compilation_context at ../output_base/external/rules_cc+/cc/private/cc_info.bzl:276
│       │       └── 130.0ms (1.3%) 6 more callees, led by (0.5%) setup_common_compile_build_variables at ../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186
│       ├── … 700.0ms (7.2%) create_cc_link_actions at ../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44
│       │   ├── 340.0ms (3.5%) _create_dynamic_link_actions at 245
│       │   │   └── 340.0ms (3.5%) 4 more callees, led by (2.6%) link_action at ../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25
│       │   └── … 280.0ms (2.9%) link_action at ../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25
│       │       └── 260.0ms (2.7%) 6 more callees, led by (1.7%) finalize_link_action at ../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25
│       └── 570.0ms (5.8%) 20 more callees, led by (1.3%) _get_copts at ../output_base/external/rules_cc+/cc/common/cc_helper.bzl:867
├── 290.0ms (3.0%, self 1.4%) _resource_set at ../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462
│   └── 150.0ms (1.5%) max
├── 100.0ms (1.0%) (anonymous) at ./MODULE.bazel:1
│   ├── 20.0ms (0.2%, self 0.9% globally) use_extension
│   └── 80.0ms (0.8%) 4 more callees, led by (0.3%) module
├── 100.0ms (1.0%) (anonymous) at ../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1
│   ├── 20.0ms (0.2%, self 0.7% globally) label_list
│   └── 70.0ms (0.7%) 6 more callees, led by (0.2%) string
├── … 60.0ms (0.6%) execute
├── … 40.0ms (0.4%, self 1.1% globally) cc_test
├── 30.0ms (0.3%) (anonymous) at ../output_base/external/rules_rust+/rust/settings/BUILD.bazel:1
│   └── 10.0ms (0.1%, self 0.7% globally) glob
├── 20.0ms (0.2%) (anonymous) at ../output_base/external/rules_cc+/cc/private/rules_impl/objc_import.bzl:1
│   └── 20.0ms (0.2%, self 0.7% globally) rule
└── 1.91s (19.5%) 117 more root frames, led by (1.1%) _python_impl at ../output_base/external/rules_python+/python/private/python.bzl:218
```

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function                   | Location                                                                         |
| ----: | ------: | -------------------------- | -------------------------------------------------------------------------------- |
| 46.8% |   4.58s | `download_and_extract`     | `<unknown>`                                                                      |
|  2.1% | 210.0ms | `create_cc_compile_action` | `<unknown>`                                                                      |
|  1.5% | 150.0ms | `max`                      | `<unknown>`                                                                      |
|  1.4% | 140.0ms | `_resource_set`            | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462` |
|  1.1% | 110.0ms | `patch`                    | `<unknown>`                                                                      |
|  1.1% | 110.0ms | `cc_test`                  | `<unknown>`                                                                      |
|  1.0% | 100.0ms | `download`                 | `<unknown>`                                                                      |
|  0.9% |  90.0ms | `use_extension`            | `<unknown>`                                                                      |
|  0.8% |  80.0ms | `execute`                  | `<unknown>`                                                                      |
|  0.7% |  70.0ms | `label_list`               | `<unknown>`                                                                      |
|  0.7% |  70.0ms | `rule`                     | `<unknown>`                                                                      |
|  0.7% |  70.0ms | `depset`                   | `<unknown>`                                                                      |
|  0.7% |  70.0ms | `glob`                     | `<unknown>`                                                                      |
|  0.7% |  70.0ms | `get_link_args`            | `<unknown>`                                                                      |
|  0.7% |  70.0ms | `run`                      | `<unknown>`                                                                      |
|  0.7% |  70.0ms | `is_enabled`               | `<unknown>`                                                                      |
|  0.7% |  70.0ms | `_tokenize`                | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`                  |
|  0.6% |  60.0ms | `toolchain`                | `<unknown>`                                                                      |
|  0.5% |  50.0ms | `module`                   | `<unknown>`                                                                      |
|  0.5% |  50.0ms | `join`                     | `<unknown>`                                                                      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Native

|     % |    Time | Function                   | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 46.8% |   4.58s | `download_and_extract`     | `<unknown>` |
|  2.1% | 210.0ms | `create_cc_compile_action` | `<unknown>` |
|  1.5% | 150.0ms | `max`                      | `<unknown>` |
|  1.1% | 110.0ms | `patch`                    | `<unknown>` |
|  1.1% | 110.0ms | `cc_test`                  | `<unknown>` |
|  1.0% | 100.0ms | `download`                 | `<unknown>` |
|  0.9% |  90.0ms | `use_extension`            | `<unknown>` |
|  0.8% |  80.0ms | `execute`                  | `<unknown>` |
|  0.7% |  70.0ms | `label_list`               | `<unknown>` |
|  0.7% |  70.0ms | `rule`                     | `<unknown>` |
|  0.7% |  70.0ms | `depset`                   | `<unknown>` |
|  0.7% |  70.0ms | `glob`                     | `<unknown>` |
|  0.7% |  70.0ms | `get_link_args`            | `<unknown>` |
|  0.7% |  70.0ms | `run`                      | `<unknown>` |
|  0.7% |  70.0ms | `is_enabled`               | `<unknown>` |
|  0.6% |  60.0ms | `toolchain`                | `<unknown>` |
|  0.5% |  50.0ms | `module`                   | `<unknown>` |
|  0.5% |  50.0ms | `join`                     | `<unknown>` |
|  0.5% |  50.0ms | `use_repo`                 | `<unknown>` |
|  0.5% |  50.0ms | `label`                    | `<unknown>` |

##### Third-party

|    % |    Time | Function                                         | Location                                                                                  |
| ---: | ------: | ------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| 1.4% | 140.0ms | `_resource_set`                                  | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`          |
| 0.7% |  70.0ms | `_tokenize`                                      | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`                           |
| 0.5% |  50.0ms | `_cc_library_impl`                               | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`          |
| 0.4% |  40.0ms | `(anonymous)`                                    | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_toolchain.bzl:1`              |
| 0.4% |  40.0ms | `configure_features`                             | `../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72` |
| 0.4% |  40.0ms | `find_cc_toolchain`                              | `../output_base/external/rules_cc+/cc/find_cc_toolchain.bzl:63`                           |
| 0.4% |  40.0ms | `finalize_link_action`                           | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`           |
| 0.4% |  40.0ms | `_setup_common_compile_build_variables_internal` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:209`    |
| 0.3% |  30.0ms | `parse_filename`                                 | `../output_base/external/rules_python+/python/private/pbs_manifest.bzl:3`                 |
| 0.3% |  30.0ms | `_init_cc_compilation_context`                   | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`      |
| 0.3% |  30.0ms | `compile`                                        | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`                     |
| 0.3% |  30.0ms | `_create_compile_source_action`                  | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`                   |
| 0.3% |  30.0ms | `_create_cc_compile_actions`                     | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`                   |
| 0.3% |  30.0ms | `link_action`                                    | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`                |
| 0.3% |  30.0ms | `create_compilation_context`                     | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`                            |
| 0.3% |  30.0ms | `_join`                                          | `../output_base/external/bazel_skylib+/lib/paths.bzl:70`                                  |
| 0.3% |  30.0ms | `_get_linked_artifact`                           | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:512`             |
| 0.3% |  30.0ms | `_copts_from_options`                            | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:391`    |
| 0.3% |  30.0ms | `_collect_native_cc_libraries`                   | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:259`                           |
| 0.2% |  20.0ms | `_tool_versions_from_manifest_entries`           | `../output_base/external/rules_python+/python/versions.bzl:341`                           |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `download_and_extract` (`<unknown>`)

|      % |  Time | Caller               | Location                                                                 |
| -----: | ----: | -------------------- | ------------------------------------------------------------------------ |
| 100.0% | 4.58s | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `create_cc_compile_action` (`<unknown>`)

|     % |    Time | Caller                          | Location                                                                |
| ----: | ------: | ------------------------------- | ----------------------------------------------------------------------- |
| 71.4% | 150.0ms | `_create_compile_source_action` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506` |
| 28.6% |  60.0ms | `_create_cc_compile_actions`    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071` |

##### `max` (`<unknown>`)

|      % |    Time | Caller          | Location                                                                         |
| -----: | ------: | --------------- | -------------------------------------------------------------------------------- |
| 100.0% | 150.0ms | `_resource_set` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462` |

##### `patch` (`<unknown>`)

|      % |    Time | Caller  | Location                                                                  |
| -----: | ------: | ------- | ------------------------------------------------------------------------- |
| 100.0% | 110.0ms | `patch` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143` |

##### `cc_test` (`<unknown>`)

|      % |    Time | Caller    | Location                                              |
| -----: | ------: | --------- | ----------------------------------------------------- |
| 100.0% | 110.0ms | `cc_test` | `../output_base/external/rules_cc+/cc/cc_test.bzl:26` |

##### `download` (`<unknown>`)

|     % |   Time | Caller                  | Location                                                                 |
| ----: | -----: | ----------------------- | ------------------------------------------------------------------------ |
| 90.0% | 90.0ms | `_download_patch`       | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73` |
| 10.0% | 10.0ms | `fetch_sdks_by_version` | `../output_base/external/rules_go+/go/private/sdk.bzl:573`               |

##### `use_extension` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                 |
| ----: | -----: | ------------- | ------------------------------------------------------------------------ |
| 22.2% | 20.0ms | `(anonymous)` | `./MODULE.bazel:1`                                                       |
| 22.2% | 20.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_python/1.5.1/MODULE.bazel:1`      |
| 11.1% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/bazel_worker_java/0.0.8/MODULE.bazel:1` |
| 11.1% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/bazel_features/1.9.1/MODULE.bazel:1`    |
| 11.1% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_go/0.38.1/MODULE.bazel:1`         |

##### `execute` (`<unknown>`)

|     % |   Time | Caller                        | Location                                                                           |
| ----: | -----: | ----------------------------- | ---------------------------------------------------------------------------------- |
| 75.0% | 60.0ms | `_execute_internal`           | `../output_base/external/rules_python+/python/private/repo_utils.bzl:115`          |
| 12.5% | 10.0ms | `_is_clang`                   | `../output_base/external/rules_cc+/cc/private/toolchain/unix_cc_configure.bzl:272` |
| 12.5% | 10.0ms | `_is_linker_option_supported` | `../output_base/external/rules_cc+/cc/private/toolchain/unix_cc_configure.bzl:156` |

##### `label_list` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                |
| ----: | -----: | ------------- | ----------------------------------------------------------------------- |
| 28.6% | 20.0ms | `(anonymous)` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1`  |
| 28.6% | 20.0ms | `(anonymous)` | `../output_base/external/rules_cc+/cc/private/rules_impl/attrs.bzl:1`   |
| 14.3% | 10.0ms | `(anonymous)` | `../output_base/external/bazel_skylib+/rules/private/bzl_library.bzl:1` |
| 14.3% | 10.0ms | `(anonymous)` | `../output_base/external/rules_python+/python/private/python.bzl:1`     |
| 14.3% | 10.0ms | `(anonymous)` | `../output_base/external/rules_python+/python/uv/private/uv.bzl:1`      |

##### `rule` (`<unknown>`)

|     % |   Time | Caller             | Location                                                                         |
| ----: | -----: | ------------------ | -------------------------------------------------------------------------------- |
| 28.6% | 20.0ms | `(anonymous)`      | `../output_base/external/rules_cc+/cc/private/rules_impl/objc_import.bzl:1`      |
| 14.3% | 10.0ms | `(anonymous)`      | `../output_base/external/bazel_skylib+/rules/private/bzl_library.bzl:1`          |
| 14.3% | 10.0ms | `make_binary_rule` | `../output_base/external/rules_java+/java/bazel/rules/bazel_java_binary.bzl:312` |
| 14.3% | 10.0ms | `(anonymous)`      | `../output_base/external/rules_rust+/rust/private/unpretty.bzl:1`                |
| 14.3% | 10.0ms | `(anonymous)`      | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_toolchain.bzl:1`     |

##### `depset` (`<unknown>`)

|     % |   Time | Caller                                            | Location                                                                                                   |
| ----: | -----: | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 28.6% | 20.0ms | `finalize_link_action`                            | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`                            |
| 14.3% | 10.0ms | `(anonymous)`                                     | `../output_base/external/rules_cc+/cc/private/link/create_linker_input.bzl:1`                              |
| 14.3% | 10.0ms | `_init_cc_compilation_context`                    | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`                       |
| 14.3% | 10.0ms | `create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |
| 14.3% | 10.0ms | `_merge_compilation_contexts`                     | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`                                             |

##### `glob` (`<unknown>`)

|     % |   Time | Caller                                | Location                                                                               |
| ----: | -----: | ------------------------------------- | -------------------------------------------------------------------------------------- |
| 14.3% | 10.0ms | `(anonymous)`                         | `../output_base/external/rules_rust+/rust/settings/BUILD.bazel:1`                      |
| 14.3% | 10.0ms | `(anonymous)`                         | `../output_base/external/rules_cc+/cc/private/toolchain/BUILD:1`                       |
| 14.3% | 10.0ms | `(anonymous)`                         | `../output_base/external/bazel_lib+/lib/BUILD.bazel:1`                                 |
| 14.3% | 10.0ms | `define_local_runtime_toolchain_impl` | `../output_base/external/rules_python+/python/private/local_runtime_repo_setup.bzl:26` |
| 14.3% | 10.0ms | `(anonymous)`                         | `./src/google/protobuf/util/BUILD.bazel:1`                                             |

##### `get_link_args` (`<unknown>`)

|      % |   Time | Caller           | Location                                                                         |
| -----: | -----: | ---------------- | -------------------------------------------------------------------------------- |
| 100.0% | 70.0ms | `_create_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |

##### `run` (`<unknown>`)

|      % |   Time | Caller           | Location                                                                         |
| -----: | -----: | ---------------- | -------------------------------------------------------------------------------- |
| 100.0% | 70.0ms | `_create_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |

##### `is_enabled` (`<unknown>`)

|     % |   Time | Caller                         | Location                                                                                  |
| ----: | -----: | ------------------------------ | ----------------------------------------------------------------------------------------- |
| 28.6% | 20.0ms | `_create_dynamic_link_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`             |
| 14.3% | 10.0ms | `_create_cc_compile_actions`   | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`                   |
| 14.3% | 10.0ms | `configure_features`           | `../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72` |
| 14.3% | 10.0ms | `use_pic_for_binaries`         | `../output_base/external/rules_cc+/cc/common/cc_helper_internal.bzl:415`                  |
| 14.3% | 10.0ms | `finalize_link_action`         | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`           |

##### `_tokenize` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`)

|      % |   Time | Caller                             | Location                                                        |
| -----: | -----: | ---------------------------------- | --------------------------------------------------------------- |
| 100.0% | 70.0ms | `_expand_make_variables_for_copts` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:850` |

##### `toolchain` (`<unknown>`)

|     % |   Time | Caller                      | Location                                                                                            |
| ----: | -----: | --------------------------- | --------------------------------------------------------------------------------------------------- |
| 33.3% | 20.0ms | `(anonymous)`               | `../output_base/external/rules_rust++rust+rust_toolchains/BUILD.bazel:1`                            |
| 33.3% | 20.0ms | `declare_bazel_toolchains`  | `../output_base/external/rules_go+/go/private/go_toolchain.bzl:128`                                 |
| 16.7% | 10.0ms | `_internal_toolchain_suite` | `../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:107`                   |
| 16.7% | 10.0ms | `(anonymous)`               | `../output_base/external/rules_swift++non_module_deps+build_bazel_rules_swift_local_config/BUILD:1` |

##### `module` (`<unknown>`)

|     % |   Time | Caller        | Location                                                               |
| ----: | -----: | ------------- | ---------------------------------------------------------------------- |
| 60.0% | 30.0ms | `(anonymous)` | `./MODULE.bazel:1`                                                     |
| 20.0% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/abseil-cpp/20230802.1/MODULE.bazel:1` |
| 20.0% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/bazel_features/1.18.0/MODULE.bazel:1` |

##### `join` (`<unknown>`)

|     % |   Time | Caller                        | Location                                                               |
| ----: | -----: | ----------------------------- | ---------------------------------------------------------------------- |
| 20.0% | 10.0ms | `(anonymous)`                 | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1` |
| 20.0% | 10.0ms | `_expand`                     | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:624`        |
| 20.0% | 10.0ms | `_tokenize`                   | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`        |
| 20.0% | 10.0ms | `_get_cc_flags_make_variable` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:783`        |
| 20.0% | 10.0ms | `_normalize`                  | `../output_base/external/bazel_skylib+/lib/paths.bzl:100`              |

##### `use_repo` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                 |
| ----: | -----: | ------------- | ------------------------------------------------------------------------ |
| 40.0% | 20.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_java/5.1.0/MODULE.bazel:1`        |
| 20.0% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_java/8.6.1/MODULE.bazel:1`        |
| 20.0% | 10.0ms | `(anonymous)` | `@@rules_fuzzing+//:MODULE.bazel:1`                                      |
| 20.0% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_foreign_cc/0.10.1/MODULE.bazel:1` |

##### `label` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                          |
| ----: | -----: | ------------- | --------------------------------------------------------------------------------- |
| 40.0% | 20.0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/private/rust.bzl:1`                     |
| 20.0% | 10.0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/private/rust_allocator_libraries.bzl:1` |
| 20.0% | 10.0ms | `(anonymous)` | `../output_base/external/rules_java+/java/common/rules/basic_java_library.bzl:1`  |
| 20.0% | 10.0ms | `(anonymous)` | `../output_base/external/rules_java+/java/common/rules/java_library.bzl:1`        |

##### `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`)

|      % |   Time | Caller  | Location                                                                                 |
| -----: | -----: | ------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 50.0ms | `proxy` | `../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29` |

##### `configure_features` (`../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72`)

|      % |   Time | Caller             | Location                                                                         |
| -----: | -----: | ------------------ | -------------------------------------------------------------------------------- |
| 100.0% | 40.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `find_cc_toolchain` (`../output_base/external/rules_cc+/cc/find_cc_toolchain.bzl:63`)

|      % |   Time | Caller             | Location                                                                         |
| -----: | -----: | ------------------ | -------------------------------------------------------------------------------- |
| 100.0% | 40.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `finalize_link_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`)

|      % |   Time | Caller        | Location                                                                   |
| -----: | -----: | ------------- | -------------------------------------------------------------------------- |
| 100.0% | 40.0ms | `link_action` | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25` |

##### `_setup_common_compile_build_variables_internal` (`../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:209`)

|      % |   Time | Caller                                 | Location                                                                               |
| -----: | -----: | -------------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% | 40.0ms | `setup_common_compile_build_variables` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186` |

##### `parse_filename` (`../output_base/external/rules_python+/python/private/pbs_manifest.bzl:3`)

|      % |   Time | Caller                   | Location                                                                    |
| -----: | -----: | ------------------------ | --------------------------------------------------------------------------- |
| 100.0% | 30.0ms | `parse_runtime_manifest` | `../output_base/external/rules_python+/python/private/pbs_manifest.bzl:115` |

##### `_init_cc_compilation_context` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`)

|      % |   Time | Caller    | Location                                                              |
| -----: | -----: | --------- | --------------------------------------------------------------------- |
| 100.0% | 30.0ms | `compile` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96` |

##### `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`)

|      % |   Time | Caller     | Location                                                         |
| -----: | -----: | ---------- | ---------------------------------------------------------------- |
| 100.0% | 30.0ms | `_compile` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:440` |

##### `_create_compile_source_action` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`)

|      % |   Time | Caller                                     | Location                                                                |
| -----: | -----: | ------------------------------------------ | ----------------------------------------------------------------------- |
| 100.0% | 30.0ms | `_create_pic_nopic_compile_source_actions` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397` |

##### `_create_cc_compile_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`)

|      % |   Time | Caller    | Location                                                              |
| -----: | -----: | --------- | --------------------------------------------------------------------- |
| 100.0% | 30.0ms | `compile` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96` |

##### `link_action` (`../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`)

|     % |   Time | Caller                              | Location                                                                      |
| ----: | -----: | ----------------------------------- | ----------------------------------------------------------------------------- |
| 66.7% | 20.0ms | `_create_action_for_static_library` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613` |
| 33.3% | 10.0ms | `_create_dynamic_link_actions`      | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245` |

##### `create_compilation_context` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`)

|      % |   Time | Caller                         | Location                                                                             |
| -----: | -----: | ------------------------------ | ------------------------------------------------------------------------------------ |
| 100.0% | 30.0ms | `_init_cc_compilation_context` | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371` |

##### `_join` (`../output_base/external/bazel_skylib+/lib/paths.bzl:70`)

|     % |   Time | Caller                       | Location                                                                            |
| ----: | -----: | ---------------------------- | ----------------------------------------------------------------------------------- |
| 66.7% | 20.0ms | `_compute_public_headers`    | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:52` |
| 33.3% | 10.0ms | `_map_linkstamps_to_outputs` | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:244`         |

##### `_get_linked_artifact` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:512`)

|     % |   Time | Caller                              | Location                                                                      |
| ----: | -----: | ----------------------------------- | ----------------------------------------------------------------------------- |
| 66.7% | 20.0ms | `_create_action_for_static_library` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613` |
| 33.3% | 10.0ms | `_create_dynamic_link_actions`      | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245` |

##### `_copts_from_options` (`../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:391`)

|      % |   Time | Caller      | Location                                                                               |
| -----: | -----: | ----------- | -------------------------------------------------------------------------------------- |
| 100.0% | 30.0ms | `get_copts` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365` |

##### `_collect_native_cc_libraries` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:259`)

|      % |   Time | Caller             | Location                                                                         |
| -----: | -----: | ------------------ | -------------------------------------------------------------------------------- |
| 100.0% | 30.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `_tool_versions_from_manifest_entries` (`../output_base/external/rules_python+/python/versions.bzl:341`)

|      % |   Time | Caller        | Location                                                      |
| -----: | -----: | ------------- | ------------------------------------------------------------- |
| 100.0% | 20.0ms | `(anonymous)` | `../output_base/external/rules_python+/python/versions.bzl:1` |

### Total time

Functions with the most time spent within the function and its callees.

|     % |    Time | Function                                           | Location                                                                                                   |
| ----: | ------: | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 49.4% |   4.84s | `_http_archive_impl`                               | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`                                   |
| 46.8% |   4.58s | `download_and_extract`                             | `<unknown>`                                                                                                |
| 24.1% |   2.36s | `proxy`                                            | `../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`                   |
| 23.5% |   2.30s | `_cc_library_impl`                                 | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`                           |
|  9.7% | 950.0ms | `_compile`                                         | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`                                           |
|  9.6% | 940.0ms | `compile`                                          | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`                                      |
|  7.6% | 740.0ms | `create_linking_context_from_compilation_outputs`  | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |
|  7.6% | 740.0ms | `_create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`                                           |
|  7.2% | 700.0ms | `create_cc_link_actions`                           | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`                               |
|  5.4% | 530.0ms | `link_action`                                      | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`                                 |
|  4.8% | 470.0ms | `_create_cc_compile_actions`                       | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`                                    |
|  3.8% | 370.0ms | `finalize_link_action`                             | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`                            |
|  3.5% | 340.0ms | `_create_dynamic_link_actions`                     | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`                              |
|  3.3% | 320.0ms | `_create_action_for_static_library`                | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`                              |
|  3.3% | 320.0ms | `_create_no_pic_and_pic_static_libs_actions`       | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545`                              |
|  3.2% | 310.0ms | `_init_cc_compilation_context`                     | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`                       |
|  3.0% | 290.0ms | `_resource_set`                                    | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`                           |
|  2.9% | 280.0ms | `_create_pic_nopic_compile_source_actions`         | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397`                                    |
|  2.8% | 270.0ms | `_create_compile_source_action`                    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`                                    |
|  2.3% | 230.0ms | `patch`                                            | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143`                                  |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Native

|     % |    Time | Function                   | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 46.8% |   4.58s | `download_and_extract`     | `<unknown>` |
|  2.1% | 210.0ms | `create_cc_compile_action` | `<unknown>` |
|  1.5% | 150.0ms | `max`                      | `<unknown>` |
|  1.1% | 110.0ms | `patch`                    | `<unknown>` |
|  1.1% | 110.0ms | `cc_test`                  | `<unknown>` |
|  1.0% | 100.0ms | `download`                 | `<unknown>` |
|  0.9% |  90.0ms | `use_extension`            | `<unknown>` |
|  0.8% |  80.0ms | `execute`                  | `<unknown>` |
|  0.7% |  70.0ms | `label_list`               | `<unknown>` |
|  0.7% |  70.0ms | `rule`                     | `<unknown>` |
|  0.7% |  70.0ms | `depset`                   | `<unknown>` |
|  0.7% |  70.0ms | `glob`                     | `<unknown>` |
|  0.7% |  70.0ms | `get_link_args`            | `<unknown>` |
|  0.7% |  70.0ms | `run`                      | `<unknown>` |
|  0.7% |  70.0ms | `is_enabled`               | `<unknown>` |
|  0.6% |  60.0ms | `toolchain`                | `<unknown>` |
|  0.5% |  50.0ms | `module`                   | `<unknown>` |
|  0.5% |  50.0ms | `join`                     | `<unknown>` |
|  0.5% |  50.0ms | `use_repo`                 | `<unknown>` |
|  0.5% |  50.0ms | `label`                    | `<unknown>` |

##### Third-party

|     % |    Time | Function                                           | Location                                                                                                   |
| ----: | ------: | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 24.1% |   2.36s | `proxy`                                            | `../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`                   |
| 23.5% |   2.30s | `_cc_library_impl`                                 | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`                           |
|  9.7% | 950.0ms | `_compile`                                         | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`                                           |
|  9.6% | 940.0ms | `compile`                                          | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`                                      |
|  7.6% | 740.0ms | `create_linking_context_from_compilation_outputs`  | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |
|  7.6% | 740.0ms | `_create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`                                           |
|  7.2% | 700.0ms | `create_cc_link_actions`                           | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`                               |
|  5.4% | 530.0ms | `link_action`                                      | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`                                 |
|  4.8% | 470.0ms | `_create_cc_compile_actions`                       | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`                                    |
|  3.8% | 370.0ms | `finalize_link_action`                             | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`                            |
|  3.5% | 340.0ms | `_create_dynamic_link_actions`                     | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`                              |
|  3.3% | 320.0ms | `_create_action_for_static_library`                | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`                              |
|  3.3% | 320.0ms | `_create_no_pic_and_pic_static_libs_actions`       | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545`                              |
|  3.2% | 310.0ms | `_init_cc_compilation_context`                     | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`                       |
|  3.0% | 290.0ms | `_resource_set`                                    | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`                           |
|  2.9% | 280.0ms | `_create_pic_nopic_compile_source_actions`         | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397`                                    |
|  2.8% | 270.0ms | `_create_compile_source_action`                    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`                                    |
|  2.1% | 210.0ms | `_create_action`                                   | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`                           |
|  1.5% | 150.0ms | `create_compilation_context`                       | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`                                             |
|  1.3% | 130.0ms | `_get_copts`                                       | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:867`                                            |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `download_and_extract` (`<unknown>`)

|      % |  Time | Caller               | Location                                                                 |
| -----: | ----: | -------------------- | ------------------------------------------------------------------------ |
| 100.0% | 4.58s | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`)

|      % |  Time | Caller  | Location                                                                                 |
| -----: | ----: | ------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 2.30s | `proxy` | `../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29` |

##### `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`)

|     % |    Time | Caller             | Location                                                                         |
| ----: | ------: | ------------------ | -------------------------------------------------------------------------------- |
| 98.9% | 940.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |
|  1.1% |  10.0ms | `cc_binary_impl`   | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_binary_impl.bzl:439` |

##### `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`)

|      % |    Time | Caller     | Location                                                         |
| -----: | ------: | ---------- | ---------------------------------------------------------------- |
| 100.0% | 940.0ms | `_compile` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:440` |

##### `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`)

|      % |    Time | Caller                                             | Location                                                         |
| -----: | ------: | -------------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% | 740.0ms | `_create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:347` |

##### `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`)

|      % |    Time | Caller             | Location                                                                         |
| -----: | ------: | ------------------ | -------------------------------------------------------------------------------- |
| 100.0% | 740.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `create_cc_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`)

|      % |    Time | Caller                                            | Location                                                                                                   |
| -----: | ------: | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 100.0% | 700.0ms | `create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |

##### `link_action` (`../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`)

|     % |    Time | Caller                              | Location                                                                      |
| ----: | ------: | ----------------------------------- | ----------------------------------------------------------------------------- |
| 52.8% | 280.0ms | `_create_action_for_static_library` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613` |
| 47.2% | 250.0ms | `_create_dynamic_link_actions`      | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245` |

##### `_create_cc_compile_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`)

|      % |    Time | Caller    | Location                                                              |
| -----: | ------: | --------- | --------------------------------------------------------------------- |
| 100.0% | 470.0ms | `compile` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96` |

##### `finalize_link_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`)

|      % |    Time | Caller        | Location                                                                   |
| -----: | ------: | ------------- | -------------------------------------------------------------------------- |
| 100.0% | 370.0ms | `link_action` | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25` |

##### `_create_dynamic_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`)

|      % |    Time | Caller                   | Location                                                                     |
| -----: | ------: | ------------------------ | ---------------------------------------------------------------------------- |
| 100.0% | 340.0ms | `create_cc_link_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44` |

##### `_create_action_for_static_library` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`)

|      % |    Time | Caller                                       | Location                                                                      |
| -----: | ------: | -------------------------------------------- | ----------------------------------------------------------------------------- |
| 100.0% | 320.0ms | `_create_no_pic_and_pic_static_libs_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545` |

##### `_create_no_pic_and_pic_static_libs_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545`)

|      % |    Time | Caller                   | Location                                                                     |
| -----: | ------: | ------------------------ | ---------------------------------------------------------------------------- |
| 100.0% | 320.0ms | `create_cc_link_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44` |

##### `_init_cc_compilation_context` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`)

|      % |    Time | Caller    | Location                                                              |
| -----: | ------: | --------- | --------------------------------------------------------------------- |
| 100.0% | 310.0ms | `compile` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96` |

##### `_create_pic_nopic_compile_source_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397`)

|      % |    Time | Caller                       | Location                                                                |
| -----: | ------: | ---------------------------- | ----------------------------------------------------------------------- |
| 100.0% | 280.0ms | `_create_cc_compile_actions` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071` |

##### `_create_compile_source_action` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`)

|      % |    Time | Caller                                     | Location                                                                |
| -----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------- |
| 100.0% | 270.0ms | `_create_pic_nopic_compile_source_actions` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397` |

##### `patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143`)

|      % |    Time | Caller               | Location                                                                 |
| -----: | ------: | -------------------- | ------------------------------------------------------------------------ |
| 100.0% | 230.0ms | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `create_cc_compile_action` (`<unknown>`)

|     % |    Time | Caller                          | Location                                                                |
| ----: | ------: | ------------------------------- | ----------------------------------------------------------------------- |
| 71.4% | 150.0ms | `_create_compile_source_action` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506` |
| 28.6% |  60.0ms | `_create_cc_compile_actions`    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071` |

##### `_create_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`)

|      % |    Time | Caller                 | Location                                                                        |
| -----: | ------: | ---------------------- | ------------------------------------------------------------------------------- |
| 100.0% | 210.0ms | `finalize_link_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25` |

##### `max` (`<unknown>`)

|      % |    Time | Caller          | Location                                                                         |
| -----: | ------: | --------------- | -------------------------------------------------------------------------------- |
| 100.0% | 150.0ms | `_resource_set` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462` |

##### `create_compilation_context` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`)

|      % |    Time | Caller                         | Location                                                                             |
| -----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------ |
| 100.0% | 150.0ms | `_init_cc_compilation_context` | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371` |

##### `_get_copts` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:867`)

|      % |    Time | Caller             | Location                                                                         |
| -----: | ------: | ------------------ | -------------------------------------------------------------------------------- |
| 100.0% | 130.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `patch` (`<unknown>`)

|      % |    Time | Caller  | Location                                                                  |
| -----: | ------: | ------- | ------------------------------------------------------------------------- |
| 100.0% | 110.0ms | `patch` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143` |

##### `cc_test` (`<unknown>`)

|      % |    Time | Caller    | Location                                              |
| -----: | ------: | --------- | ----------------------------------------------------- |
| 100.0% | 110.0ms | `cc_test` | `../output_base/external/rules_cc+/cc/cc_test.bzl:26` |

##### `download` (`<unknown>`)

|     % |   Time | Caller                  | Location                                                                 |
| ----: | -----: | ----------------------- | ------------------------------------------------------------------------ |
| 90.0% | 90.0ms | `_download_patch`       | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73` |
| 10.0% | 10.0ms | `fetch_sdks_by_version` | `../output_base/external/rules_go+/go/private/sdk.bzl:573`               |

##### `use_extension` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                 |
| ----: | -----: | ------------- | ------------------------------------------------------------------------ |
| 22.2% | 20.0ms | `(anonymous)` | `./MODULE.bazel:1`                                                       |
| 22.2% | 20.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_python/1.5.1/MODULE.bazel:1`      |
| 11.1% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/bazel_worker_java/0.0.8/MODULE.bazel:1` |
| 11.1% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/bazel_features/1.9.1/MODULE.bazel:1`    |
| 11.1% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_go/0.38.1/MODULE.bazel:1`         |

##### `execute` (`<unknown>`)

|     % |   Time | Caller                        | Location                                                                           |
| ----: | -----: | ----------------------------- | ---------------------------------------------------------------------------------- |
| 75.0% | 60.0ms | `_execute_internal`           | `../output_base/external/rules_python+/python/private/repo_utils.bzl:115`          |
| 12.5% | 10.0ms | `_is_clang`                   | `../output_base/external/rules_cc+/cc/private/toolchain/unix_cc_configure.bzl:272` |
| 12.5% | 10.0ms | `_is_linker_option_supported` | `../output_base/external/rules_cc+/cc/private/toolchain/unix_cc_configure.bzl:156` |

##### `label_list` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                |
| ----: | -----: | ------------- | ----------------------------------------------------------------------- |
| 28.6% | 20.0ms | `(anonymous)` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1`  |
| 28.6% | 20.0ms | `(anonymous)` | `../output_base/external/rules_cc+/cc/private/rules_impl/attrs.bzl:1`   |
| 14.3% | 10.0ms | `(anonymous)` | `../output_base/external/bazel_skylib+/rules/private/bzl_library.bzl:1` |
| 14.3% | 10.0ms | `(anonymous)` | `../output_base/external/rules_python+/python/private/python.bzl:1`     |
| 14.3% | 10.0ms | `(anonymous)` | `../output_base/external/rules_python+/python/uv/private/uv.bzl:1`      |

##### `rule` (`<unknown>`)

|     % |   Time | Caller             | Location                                                                         |
| ----: | -----: | ------------------ | -------------------------------------------------------------------------------- |
| 28.6% | 20.0ms | `(anonymous)`      | `../output_base/external/rules_cc+/cc/private/rules_impl/objc_import.bzl:1`      |
| 14.3% | 10.0ms | `(anonymous)`      | `../output_base/external/bazel_skylib+/rules/private/bzl_library.bzl:1`          |
| 14.3% | 10.0ms | `make_binary_rule` | `../output_base/external/rules_java+/java/bazel/rules/bazel_java_binary.bzl:312` |
| 14.3% | 10.0ms | `(anonymous)`      | `../output_base/external/rules_rust+/rust/private/unpretty.bzl:1`                |
| 14.3% | 10.0ms | `(anonymous)`      | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_toolchain.bzl:1`     |

##### `depset` (`<unknown>`)

|     % |   Time | Caller                                            | Location                                                                                                   |
| ----: | -----: | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 28.6% | 20.0ms | `finalize_link_action`                            | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`                            |
| 14.3% | 10.0ms | `(anonymous)`                                     | `../output_base/external/rules_cc+/cc/private/link/create_linker_input.bzl:1`                              |
| 14.3% | 10.0ms | `_init_cc_compilation_context`                    | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`                       |
| 14.3% | 10.0ms | `create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |
| 14.3% | 10.0ms | `_merge_compilation_contexts`                     | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`                                             |

##### `glob` (`<unknown>`)

|     % |   Time | Caller                                | Location                                                                               |
| ----: | -----: | ------------------------------------- | -------------------------------------------------------------------------------------- |
| 14.3% | 10.0ms | `(anonymous)`                         | `../output_base/external/rules_rust+/rust/settings/BUILD.bazel:1`                      |
| 14.3% | 10.0ms | `(anonymous)`                         | `../output_base/external/rules_cc+/cc/private/toolchain/BUILD:1`                       |
| 14.3% | 10.0ms | `(anonymous)`                         | `../output_base/external/bazel_lib+/lib/BUILD.bazel:1`                                 |
| 14.3% | 10.0ms | `define_local_runtime_toolchain_impl` | `../output_base/external/rules_python+/python/private/local_runtime_repo_setup.bzl:26` |
| 14.3% | 10.0ms | `(anonymous)`                         | `./src/google/protobuf/util/BUILD.bazel:1`                                             |

##### `get_link_args` (`<unknown>`)

|      % |   Time | Caller           | Location                                                                         |
| -----: | -----: | ---------------- | -------------------------------------------------------------------------------- |
| 100.0% | 70.0ms | `_create_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |

##### `run` (`<unknown>`)

|      % |   Time | Caller           | Location                                                                         |
| -----: | -----: | ---------------- | -------------------------------------------------------------------------------- |
| 100.0% | 70.0ms | `_create_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |

##### `is_enabled` (`<unknown>`)

|     % |   Time | Caller                         | Location                                                                                  |
| ----: | -----: | ------------------------------ | ----------------------------------------------------------------------------------------- |
| 28.6% | 20.0ms | `_create_dynamic_link_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`             |
| 14.3% | 10.0ms | `_create_cc_compile_actions`   | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`                   |
| 14.3% | 10.0ms | `configure_features`           | `../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72` |
| 14.3% | 10.0ms | `use_pic_for_binaries`         | `../output_base/external/rules_cc+/cc/common/cc_helper_internal.bzl:415`                  |
| 14.3% | 10.0ms | `finalize_link_action`         | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`           |

##### `toolchain` (`<unknown>`)

|     % |   Time | Caller                      | Location                                                                                            |
| ----: | -----: | --------------------------- | --------------------------------------------------------------------------------------------------- |
| 33.3% | 20.0ms | `(anonymous)`               | `../output_base/external/rules_rust++rust+rust_toolchains/BUILD.bazel:1`                            |
| 33.3% | 20.0ms | `declare_bazel_toolchains`  | `../output_base/external/rules_go+/go/private/go_toolchain.bzl:128`                                 |
| 16.7% | 10.0ms | `_internal_toolchain_suite` | `../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:107`                   |
| 16.7% | 10.0ms | `(anonymous)`               | `../output_base/external/rules_swift++non_module_deps+build_bazel_rules_swift_local_config/BUILD:1` |

##### `module` (`<unknown>`)

|     % |   Time | Caller        | Location                                                               |
| ----: | -----: | ------------- | ---------------------------------------------------------------------- |
| 60.0% | 30.0ms | `(anonymous)` | `./MODULE.bazel:1`                                                     |
| 20.0% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/abseil-cpp/20230802.1/MODULE.bazel:1` |
| 20.0% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/bazel_features/1.18.0/MODULE.bazel:1` |

##### `join` (`<unknown>`)

|     % |   Time | Caller                        | Location                                                               |
| ----: | -----: | ----------------------------- | ---------------------------------------------------------------------- |
| 20.0% | 10.0ms | `(anonymous)`                 | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1` |
| 20.0% | 10.0ms | `_expand`                     | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:624`        |
| 20.0% | 10.0ms | `_tokenize`                   | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`        |
| 20.0% | 10.0ms | `_get_cc_flags_make_variable` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:783`        |
| 20.0% | 10.0ms | `_normalize`                  | `../output_base/external/bazel_skylib+/lib/paths.bzl:100`              |

##### `use_repo` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                 |
| ----: | -----: | ------------- | ------------------------------------------------------------------------ |
| 40.0% | 20.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_java/5.1.0/MODULE.bazel:1`        |
| 20.0% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_java/8.6.1/MODULE.bazel:1`        |
| 20.0% | 10.0ms | `(anonymous)` | `@@rules_fuzzing+//:MODULE.bazel:1`                                      |
| 20.0% | 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_foreign_cc/0.10.1/MODULE.bazel:1` |

##### `label` (`<unknown>`)

|     % |   Time | Caller        | Location                                                                          |
| ----: | -----: | ------------- | --------------------------------------------------------------------------------- |
| 40.0% | 20.0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/private/rust.bzl:1`                     |
| 20.0% | 10.0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/private/rust_allocator_libraries.bzl:1` |
| 20.0% | 10.0ms | `(anonymous)` | `../output_base/external/rules_java+/java/common/rules/basic_java_library.bzl:1`  |
| 20.0% | 10.0ms | `(anonymous)` | `../output_base/external/rules_java+/java/common/rules/java_library.bzl:1`        |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_http_archive_impl` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`)

|     % |    Time | Callee                 | Location                                                                  |
| ----: | ------: | ---------------------- | ------------------------------------------------------------------------- |
| 94.6% |   4.58s | `download_and_extract` | `<unknown>`                                                               |
|  4.8% | 230.0ms | `patch`                | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143` |

##### `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)

|     % |   Time | Callee             | Location                                                                         |
| ----: | -----: | ------------------ | -------------------------------------------------------------------------------- |
| 97.5% |  2.30s | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |
|  1.7% | 40.0ms | `_impl`            | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_binary_impl.bzl:843` |

##### `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`)

|     % |    Time | Callee                                             | Location                                                                                  |
| ----: | ------: | -------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 40.9% | 940.0ms | `_compile`                                         | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`                          |
| 32.2% | 740.0ms | `_create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`                          |
|  5.7% | 130.0ms | `_get_copts`                                       | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:867`                           |
|  3.5% |  80.0ms | `configure_features`                               | `../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72` |
|  2.2% |  50.0ms | `merge_compilation_outputs`                        | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_outputs.bzl:182`     |

##### `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`)

|     % |    Time | Callee              | Location                                                              |
| ----: | ------: | ------------------- | --------------------------------------------------------------------- |
| 98.9% | 940.0ms | `compile`           | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96` |
|  1.1% |  10.0ms | `check_private_api` | `<unknown>`                                                           |

##### `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`)

|     % |    Time | Callee                                 | Location                                                                               |
| ----: | ------: | -------------------------------------- | -------------------------------------------------------------------------------------- |
| 50.0% | 470.0ms | `_create_cc_compile_actions`           | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`                |
| 33.0% | 310.0ms | `_init_cc_compilation_context`         | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`   |
|  5.3% |  50.0ms | `setup_common_compile_build_variables` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186` |
|  3.2% |  30.0ms | `use_pic_for_binaries`                 | `../output_base/external/rules_cc+/cc/common/cc_helper_internal.bzl:415`               |
|  2.1% |  20.0ms | `create_compilation_outputs_internal`  | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_outputs.bzl:46`   |

##### `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`)

|     % |    Time | Callee                   | Location                                                                       |
| ----: | ------: | ------------------------ | ------------------------------------------------------------------------------ |
| 94.6% | 700.0ms | `create_cc_link_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`   |
|  1.4% |  10.0ms | `depset`                 | `<unknown>`                                                                    |
|  1.4% |  10.0ms | `create_linker_input`    | `../output_base/external/rules_cc+/cc/private/link/create_linker_input.bzl:31` |
|  1.4% |  10.0ms | `merge_linking_contexts` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:197`                 |

##### `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`)

|      % |    Time | Callee                                            | Location                                                                                                   |
| -----: | ------: | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 100.0% | 740.0ms | `create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |

##### `create_cc_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`)

|     % |    Time | Callee                                       | Location                                                                          |
| ----: | ------: | -------------------------------------------- | --------------------------------------------------------------------------------- |
| 48.6% | 340.0ms | `_create_dynamic_link_actions`               | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`     |
| 45.7% | 320.0ms | `_create_no_pic_and_pic_static_libs_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545`     |
|  1.4% |  10.0ms | `struct`                                     | `<unknown>`                                                                       |
|  1.4% |  10.0ms | `make_library_to_link`                       | `../output_base/external/rules_cc+/cc/private/link/create_library_to_link.bzl:68` |

##### `link_action` (`../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`)

|     % |    Time | Callee                            | Location                                                                        |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------------------------- |
| 69.8% | 370.0ms | `finalize_link_action`            | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25` |
|  7.5% |  40.0ms | `dynamic_library_soname`          | `<unknown>`                                                                     |
|  3.8% |  20.0ms | `create_shared_non_lto_artifacts` | `../output_base/external/rules_cc+/cc/private/link/lto_backends.bzl:202`        |
|  3.8% |  20.0ms | `_map_linkstamps_to_outputs`      | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:244`     |
|  3.8% |  20.0ms | `root_relative_path`              | `../output_base/external/rules_cc+/cc/common/cc_helper_internal.bzl:447`        |

##### `_create_cc_compile_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`)

|     % |    Time | Callee                                     | Location                                                                               |
| ----: | ------: | ------------------------------------------ | -------------------------------------------------------------------------------------- |
| 59.6% | 280.0ms | `_create_pic_nopic_compile_source_actions` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397`                |
| 12.8% |  60.0ms | `create_cc_compile_action`                 | `<unknown>`                                                                            |
|  4.3% |  20.0ms | `_get_compile_output_file`                 | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:2143`                |
|  4.3% |  20.0ms | `dotd_files_enabled`                       | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:658`   |
|  4.3% |  20.0ms | `get_copts`                                | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365` |

##### `finalize_link_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`)

|     % |    Time | Callee                 | Location                                                                         |
| ----: | ------: | ---------------------- | -------------------------------------------------------------------------------- |
| 56.8% | 210.0ms | `_create_action`       | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |
|  8.1% |  30.0ms | `collect_solib_dirs`   | `../output_base/external/rules_cc+/cc/private/link/collect_solib_dirs.bzl:23`    |
|  5.4% |  20.0ms | `_get_tool_for_action` | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:21`                         |
|  5.4% |  20.0ms | `depset`               | `<unknown>`                                                                      |
|  2.7% |  10.0ms | `intern_seq`           | `<unknown>`                                                                      |

##### `_create_dynamic_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`)

|     % |    Time | Callee                               | Location                                                                      |
| ----: | ------: | ------------------------------------ | ----------------------------------------------------------------------------- |
| 73.5% | 250.0ms | `link_action`                        | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`    |
| 11.8% |  40.0ms | `_construct_dynamic_library_to_link` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:470` |
|  8.8% |  30.0ms | `_get_linked_artifact`               | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:512` |
|  5.9% |  20.0ms | `is_enabled`                         | `<unknown>`                                                                   |

##### `_create_action_for_static_library` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`)

|     % |    Time | Callee                 | Location                                                                      |
| ----: | ------: | ---------------------- | ----------------------------------------------------------------------------- |
| 87.5% | 280.0ms | `link_action`          | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`    |
|  9.4% |  30.0ms | `_get_linked_artifact` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:512` |

##### `_create_no_pic_and_pic_static_libs_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545`)

|      % |    Time | Callee                              | Location                                                                      |
| -----: | ------: | ----------------------------------- | ----------------------------------------------------------------------------- |
| 100.0% | 320.0ms | `_create_action_for_static_library` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613` |

##### `_init_cc_compilation_context` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`)

|     % |    Time | Callee                       | Location                                                                            |
| ----: | ------: | ---------------------------- | ----------------------------------------------------------------------------------- |
| 48.4% | 150.0ms | `create_compilation_context` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`                      |
| 29.0% |  90.0ms | `_compute_public_headers`    | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:52` |
|  6.5% |  20.0ms | `_enabled`                   | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:49` |
|  3.2% |  10.0ms | `depset`                     | `<unknown>`                                                                         |
|  3.2% |  10.0ms | `_include_dir`               | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:29` |

##### `_resource_set` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`)

|     % |    Time | Callee | Location    |
| ----: | ------: | ------ | ----------- |
| 51.7% | 150.0ms | `max`  | `<unknown>` |

##### `_create_pic_nopic_compile_source_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397`)

|     % |    Time | Callee                          | Location                                                                |
| ----: | ------: | ------------------------------- | ----------------------------------------------------------------------- |
| 96.4% | 270.0ms | `_create_compile_source_action` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506` |

##### `_create_compile_source_action` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`)

|     % |    Time | Callee                     | Location                                                                               |
| ----: | ------: | -------------------------- | -------------------------------------------------------------------------------------- |
| 55.6% | 150.0ms | `create_cc_compile_action` | `<unknown>`                                                                            |
| 14.8% |  40.0ms | `get_copts`                | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365` |
|  7.4% |  20.0ms | `_get_compile_output_file` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:2143`                |
|  7.4% |  20.0ms | `_maybe_declare_dotd_file` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:2213`                |
|  3.7% |  10.0ms | `_maybe_declare_gcno_file` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:2274`                |

##### `patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143`)

|     % |    Time | Callee            | Location                                                                 |
| ----: | ------: | ----------------- | ------------------------------------------------------------------------ |
| 47.8% | 110.0ms | `patch`           | `<unknown>`                                                              |
| 39.1% |  90.0ms | `_download_patch` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73` |
|  4.3% |  10.0ms | `report_progress` | `<unknown>`                                                              |
|  4.3% |  10.0ms | `path`            | `<unknown>`                                                              |

##### `_create_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`)

|     % |   Time | Callee                        | Location                                                 |
| ----: | -----: | ----------------------------- | -------------------------------------------------------- |
| 33.3% | 70.0ms | `get_link_args`               | `<unknown>`                                              |
| 33.3% | 70.0ms | `run`                         | `<unknown>`                                              |
|  9.5% | 20.0ms | `_get_execution_requirements` | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:24` |
|  4.8% | 10.0ms | `_get_environment_variables`  | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:33` |
|  4.8% | 10.0ms | `compilation_mode`            | `<unknown>`                                              |

##### `create_compilation_context` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`)

|     % |    Time | Callee                        | Location                                                       |
| ----: | ------: | ----------------------------- | -------------------------------------------------------------- |
| 66.7% | 100.0ms | `_merge_compilation_contexts` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410` |
| 13.3% |  20.0ms | `_normalize_paths`            | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:271` |

##### `_get_copts` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:867`)

|     % |    Time | Callee                             | Location                                                        |
| ----: | ------: | ---------------------------------- | --------------------------------------------------------------- |
| 92.3% | 120.0ms | `_expand_make_variables_for_copts` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:850` |

## Hottest call stacks

Call stacks with the most time spent in their leaf frame.

|     % |    Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 46.8% |   4.58s | `download_and_extract` ← `_http_archive_impl` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.5% | 150.0ms | `create_cc_compile_action` ← `_create_compile_source_action` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`) ← `_create_pic_nopic_compile_source_actions` (1397) ← `_create_cc_compile_actions` (1071) ← `compile` (96) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  1.5% | 150.0ms | `max` ← `_resource_set` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  1.1% | 110.0ms | `patch` ← `patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143`) ← `_http_archive_impl` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  0.9% |  90.0ms | `download` ← `_download_patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73`) ← `patch` (143) ← `_http_archive_impl` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.7% |  70.0ms | `_tokenize` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`) ← `_expand_make_variables_for_copts` (850) ← `_get_copts` (867) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  0.6% |  60.0ms | `execute` ← `_execute_internal` (`../output_base/external/rules_python+/python/private/repo_utils.bzl:115`) ← `_execute_unchecked` (220) ← `_local_runtime_repo_impl` (`../output_base/external/rules_python+/python/private/local_runtime_repo.bzl:114`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.6% |  60.0ms | `create_cc_compile_action` ← `_create_cc_compile_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`) ← `compile` (96) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  0.5% |  50.0ms | `get_link_args` ← `_create_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`) ← `finalize_link_action` (25) ← `link_action` (`../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`) ← `_create_action_for_static_library` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`) ← `_create_no_pic_and_pic_static_libs_actions` (545) ← `create_cc_link_actions` (44) ← `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`) ← `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`) |
|  0.5% |  50.0ms | `run` ← `_create_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`) ← `finalize_link_action` (25) ← `link_action` (`../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`) ← `_create_dynamic_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`) ← `create_cc_link_actions` (44) ← `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`) ← `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                     |
|  0.5% |  50.0ms | `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  0.4% |  40.0ms | `find_cc_toolchain` (`../output_base/external/rules_cc+/cc/find_cc_toolchain.bzl:63`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  0.4% |  40.0ms | `cc_test` ← `cc_test` (`../output_base/external/rules_cc+/cc/cc_test.bzl:26`) ← `(anonymous)` (`./src/google/protobuf/BUILD.bazel:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.4% |  40.0ms | `finalize_link_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`) ← `link_action` (`../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`) ← `_create_dynamic_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`) ← `create_cc_link_actions` (44) ← `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`) ← `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                      |
|  0.4% |  40.0ms | `dynamic_library_symlink` ← `_construct_dynamic_library_to_link` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:470`) ← `_create_dynamic_link_actions` (245) ← `create_cc_link_actions` (44) ← `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`) ← `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                     |
|  0.4% |  40.0ms | `_setup_common_compile_build_variables_internal` (`../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:209`) ← `setup_common_compile_build_variables` (186) ← `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.4% |  40.0ms | `configure_features` (`../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.3% |  30.0ms | `module` ← `(anonymous)` (`./MODULE.bazel:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.3% |  30.0ms | `call` ← `(anonymous)` (`./MODULE.bazel:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.3% |  30.0ms | `bzl_library` ← `bzl_library` (`../output_base/external/bazel_skylib+/bzl_library.bzl:26`) ← `(anonymous)` (`./bazel/toolchains/BUILD:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
