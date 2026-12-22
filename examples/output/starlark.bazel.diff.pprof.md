# CPU profile diff

Spent 6.88s → 9.79s (+2.910s, +42.3%) in a 39m 3.14s → 39m 46.25s recording (<0.01 cores busy on average).

| Category         | Change |     Delta |             % |             Time |
| ---------------- | -----: | --------: | ------------: | ---------------: |
| Native           | +52.8% |   +2.770s | 76.3% → 81.9% |    5.25s → 8.02s |
| Third-party      | +12.2% | +180.00ms | 21.5% → 17.0% |    1.48s → 1.66s |
| Standard library | -30.8% |  -40.00ms |   1.9% → 0.9% | 130.0ms → 90.0ms |
| Ours             |   0.0% |       0ms |   0.3% → 0.2% |           20.0ms |

Paths starting with `./` or `../` are relative to `/src/protobuf/`.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 1.25s → 4.84s (18.2% → 49.4%) _http_archive_impl at ../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194
│   ├── 1.10s → 4.58s (16.0% → 46.8%) download_and_extract
│   ├── 60.0ms → 230.0ms (0.9% → 2.3%) patch at ../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143
│   │   ├── 0ms → 110.0ms (0.0% → 1.1%) patch
│   │   └── 60.0ms → 110.0ms (0.9% → 1.1%) 4 more callees, led by (0.7% → 0.9%) _download_patch at 73
│   └── 30.0ms → 0ms (0.4% → 0.0%) get_auth at ../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:519
├── 2.71s → 2.36s (39.4% → 24.1%) proxy at ../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29
│   └── 2.66s → 2.30s (38.7% → 23.5%, self 0.6% → 0.5%) _cc_library_impl at ../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24
│       ├── 1.14s → 940.0ms (16.6% → 9.6%) _compile at ../output_base/external/rules_cc+/cc/private/cc_common.bzl:440
│       │   └── 1.12s → 930.0ms (16.3% → 9.5%) compile at ../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96
│       │       ├── 600.0ms → 470.0ms (8.7% → 4.8%, self 0.6% → 0.3%) _create_cc_compile_actions at 1071
│       │       │   ├── 310.0ms → 280.0ms (4.5% → 2.9%) _create_pic_nopic_compile_source_actions at 1397
│       │       │   │   └── 290.0ms → 270.0ms (4.2% → 2.8%, self 0.6% → 0.3%) _create_compile_source_action at 1506
│       │       │   │       ├── 60.0ms → 150.0ms (0.9% → 1.5%, self 2.0% → 2.1% globally) create_cc_compile_action
│       │       │   │       └── 190.0ms → 90.0ms (2.8% → 0.9%) 8 more callees, led by (0.7% → 0.4%) get_copts at ../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365
│       │       │   └── 250.0ms → 160.0ms (3.6% → 1.6%) 14 more callees, led by (1.2% → 0.6%) create_cc_compile_action
│       │       ├── 320.0ms → 300.0ms (4.7% → 3.1%) _init_cc_compilation_context at ../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371
│       │       │   ├── 240.0ms → 140.0ms (3.5% → 1.4%) create_compilation_context at ../output_base/external/rules_cc+/cc/private/cc_info.bzl:276
│       │       │   │   ├── 150.0ms → 90.0ms (2.2% → 0.9%, self 0.7% → 0.1%) _merge_compilation_contexts at 410
│       │       │   │   │   └── 70.0ms → 50.0ms (1.0% → 0.5%) _flat_depset at 396
│       │       │   │   │       └── 40.0ms → 0ms (0.6% → 0.0%, self 2.3% → 0.7% globally) depset
│       │       │   │   └── 30.0ms → 0ms (0.4% → 0.0%) create_header_info
│       │       │   └── 80.0ms → 130.0ms (1.2% → 1.3%) 7 more callees, led by (0.3% → 0.9%) _compute_public_headers at 52
│       │       ├── 100.0ms → 50.0ms (1.5% → 0.5%) setup_common_compile_build_variables at ../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186
│       │       │   └── 70.0ms → 10.0ms (1.0% → 0.1%) combine_cc_toolchain_variables
│       │       └── 100.0ms → 80.0ms (1.5% → 0.8%) 9 more callees, led by (0.3% → 0.2%) create_compilation_outputs_internal at ../output_base/external/rules_cc+/cc/private/compile/cc_compilation_outputs.bzl:46
│       ├── 710.0ms → 740.0ms (10.3% → 7.6%) _create_linking_context_from_compilation_outputs at ../output_base/external/rules_cc+/cc/private/cc_common.bzl:347
│       │   └── 710.0ms → 740.0ms (10.3% → 7.6%) create_linking_context_from_compilation_outputs at ../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28
│       │       ├── 630.0ms → 700.0ms (9.2% → 7.2%) create_cc_link_actions at ../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44
│       │       │   └── 630.0ms → 680.0ms (9.2% → 6.9%) 5 more callees, led by (5.5% → 3.3%) _create_no_pic_and_pic_static_libs_actions at 545
│       │       ├── 30.0ms → 0ms (0.4% → 0.0%) same_package_label
│       │       └── 20.0ms → 10.0ms (0.3% → 0.1%) depset
│       ├── 110.0ms → 130.0ms (1.6% → 1.3%) _get_copts at ../output_base/external/rules_cc+/cc/common/cc_helper.bzl:867
│       │   ├── 20.0ms → 0ms (0.3% → 0.0%) _is_enabled at ../output_base/external/rules_cc+/cc/private/cc_common.bzl:161
│       │   │   └── 20.0ms → 0ms (0.3% → 0.0%, self 2.0% → 0.7% globally) is_enabled
│       │   └── 80.0ms → 120.0ms (1.2%) 2 more callees, led by (1.0% → 1.2%) _expand_make_variables_for_copts at 850
│       └── 660.0ms → 440.0ms (9.6% → 4.5%) 34 more callees, led by (1.2% → 0.1%) _get_linking_contexts_from_deps at ../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292
├── 430.0ms → 290.0ms (6.3% → 3.0%, self 2.8% → 1.4%) _resource_set at ../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462
│   └── 240.0ms → 150.0ms (3.5% → 1.5%) max
└── 2.49s → 2.30s (36.2% → 23.5%) 184 more root frames, led by (1.6% → 1.0%) (anonymous) at ../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1
```

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time | Function                                         | Location                                                                               |
| ------: | --------: | ------------: | ----------------: | ------------------------------------------------ | -------------------------------------------------------------------------------------- |
| +316.4% |   +3.480s | 16.0% → 46.8% |     1.10s → 4.58s | `download_and_extract`                           | `<unknown>`                                                                            |
|     new | +110.00ms |   0.0% → 1.1% |     0ms → 110.0ms | `patch`                                          | `<unknown>`                                                                            |
|  +50.0% |  +70.00ms |   2.0% → 2.1% | 140.0ms → 210.0ms | `create_cc_compile_action`                       | `<unknown>`                                                                            |
| +400.0% |  +40.00ms |   0.1% → 0.5% |   10.0ms → 50.0ms | `use_repo`                                       | `<unknown>`                                                                            |
|     new |  +40.00ms |   0.0% → 0.4% |      0ms → 40.0ms | `(anonymous)`                                    | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_toolchain.bzl:1`           |
| +100.0% |  +40.00ms |   0.6% → 0.8% |   40.0ms → 80.0ms | `execute`                                        | `<unknown>`                                                                            |
| +133.3% |  +40.00ms |   0.4% → 0.7% |   30.0ms → 70.0ms | `_tokenize`                                      | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`                        |
|     new |  +40.00ms |   0.0% → 0.4% |      0ms → 40.0ms | `_setup_common_compile_build_variables_internal` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:209` |
|     new |  +40.00ms |   0.0% → 0.4% |      0ms → 40.0ms | `values`                                         | `<unknown>`                                                                            |
| +150.0% |  +30.00ms |   0.3% → 0.5% |   20.0ms → 50.0ms | `join`                                           | `<unknown>`                                                                            |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `compile`                                        | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`                  |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `_init_cc_compilation_context`                   | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`   |
| +300.0% |  +30.00ms |   0.1% → 0.4% |   10.0ms → 40.0ms | `dynamic_library_soname`                         | `<unknown>`                                                                            |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `_collect_native_cc_libraries`                   | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:259`                        |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `toolchain_type`                                 | `<unknown>`                                                                            |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `tag_class`                                      | `<unknown>`                                                                            |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `parse_filename`                                 | `../output_base/external/rules_python+/python/private/pbs_manifest.bzl:3`              |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `decode`                                         | `<unknown>`                                                                            |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `startswith`                                     | `<unknown>`                                                                            |
| +200.0% |  +20.00ms |   0.1% → 0.3% |   10.0ms → 30.0ms | `call`                                           | `<unknown>`                                                                            |

##### Native

|  Change |     Delta |             % |              Time | Function                     | Location    |
| ------: | --------: | ------------: | ----------------: | ---------------------------- | ----------- |
| +316.4% |   +3.480s | 16.0% → 46.8% |     1.10s → 4.58s | `download_and_extract`       | `<unknown>` |
|     new | +110.00ms |   0.0% → 1.1% |     0ms → 110.0ms | `patch`                      | `<unknown>` |
|  +50.0% |  +70.00ms |   2.0% → 2.1% | 140.0ms → 210.0ms | `create_cc_compile_action`   | `<unknown>` |
| +400.0% |  +40.00ms |   0.1% → 0.5% |   10.0ms → 50.0ms | `use_repo`                   | `<unknown>` |
| +100.0% |  +40.00ms |   0.6% → 0.8% |   40.0ms → 80.0ms | `execute`                    | `<unknown>` |
|     new |  +40.00ms |   0.0% → 0.4% |      0ms → 40.0ms | `values`                     | `<unknown>` |
| +150.0% |  +30.00ms |   0.3% → 0.5% |   20.0ms → 50.0ms | `join`                       | `<unknown>` |
| +300.0% |  +30.00ms |   0.1% → 0.4% |   10.0ms → 40.0ms | `dynamic_library_soname`     | `<unknown>` |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `toolchain_type`             | `<unknown>` |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `tag_class`                  | `<unknown>` |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `decode`                     | `<unknown>` |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `startswith`                 | `<unknown>` |
| +200.0% |  +20.00ms |   0.1% → 0.3% |   10.0ms → 30.0ms | `call`                       | `<unknown>` |
| +200.0% |  +20.00ms |   0.1% → 0.3% |   10.0ms → 30.0ms | `configure_features`         | `<unknown>` |
| +200.0% |  +20.00ms |   0.1% → 0.3% |   10.0ms → 30.0ms | `per_file_copts`             | `<unknown>` |
| +100.0% |  +20.00ms |   0.3% → 0.4% |   20.0ms → 40.0ms | `freeze`                     | `<unknown>` |
| +200.0% |  +20.00ms |   0.1% → 0.3% |   10.0ms → 30.0ms | `compilation_mode`           | `<unknown>` |
| +200.0% |  +20.00ms |   0.1% → 0.3% |   10.0ms → 30.0ms | `declare_shareable_artifact` | `<unknown>` |
|     new |  +20.00ms |   0.0% → 0.2% |      0ms → 20.0ms | `split`                      | `<unknown>` |
|     new |  +20.00ms |   0.0% → 0.2% |      0ms → 20.0ms | `read`                       | `<unknown>` |

##### Third-party

|  Change |    Delta |           % |            Time | Function                                         | Location                                                                                  |
| ------: | -------: | ----------: | --------------: | ------------------------------------------------ | ----------------------------------------------------------------------------------------- |
|     new | +40.00ms | 0.0% → 0.4% |    0ms → 40.0ms | `(anonymous)`                                    | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_toolchain.bzl:1`              |
| +133.3% | +40.00ms | 0.4% → 0.7% | 30.0ms → 70.0ms | `_tokenize`                                      | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`                           |
|     new | +40.00ms | 0.0% → 0.4% |    0ms → 40.0ms | `_setup_common_compile_build_variables_internal` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:209`    |
|     new | +30.00ms | 0.0% → 0.3% |    0ms → 30.0ms | `compile`                                        | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`                     |
|     new | +30.00ms | 0.0% → 0.3% |    0ms → 30.0ms | `_init_cc_compilation_context`                   | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`      |
|     new | +30.00ms | 0.0% → 0.3% |    0ms → 30.0ms | `_collect_native_cc_libraries`                   | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:259`                           |
|     new | +30.00ms | 0.0% → 0.3% |    0ms → 30.0ms | `parse_filename`                                 | `../output_base/external/rules_python+/python/private/pbs_manifest.bzl:3`                 |
| +100.0% | +20.00ms | 0.3% → 0.4% | 20.0ms → 40.0ms | `configure_features`                             | `../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72` |
| +200.0% | +20.00ms | 0.1% → 0.3% | 10.0ms → 30.0ms | `link_action`                                    | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`                |
|     new | +20.00ms | 0.0% → 0.2% |    0ms → 20.0ms | `create_cc_link_actions`                         | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`              |
| +100.0% | +20.00ms | 0.3% → 0.4% | 20.0ms → 40.0ms | `finalize_link_action`                           | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`           |
|     new | +20.00ms | 0.0% → 0.2% |    0ms → 20.0ms | `_flat_depset`                                   | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:396`                            |
|     new | +20.00ms | 0.0% → 0.2% |    0ms → 20.0ms | `_enabled`                                       | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:49`       |
| +200.0% | +20.00ms | 0.1% → 0.3% | 10.0ms → 30.0ms | `_copts_from_options`                            | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:391`    |
| +200.0% | +20.00ms | 0.1% → 0.3% | 10.0ms → 30.0ms | `_join`                                          | `../output_base/external/bazel_skylib+/lib/paths.bzl:70`                                  |
|     new | +20.00ms | 0.0% → 0.2% |    0ms → 20.0ms | `_tool_versions_from_manifest_entries`           | `../output_base/external/rules_python+/python/versions.bzl:341`                           |
|     new | +20.00ms | 0.0% → 0.2% |    0ms → 20.0ms | `(anonymous)`                                    | `../output_base/external/rules_rust+/rust/known_shas.bzl:1`                               |
|     new | +20.00ms | 0.0% → 0.2% |    0ms → 20.0ms | `(anonymous)`                                    | `../output_base/external/rules_go+/go/private/context.bzl:1`                              |
|     new | +20.00ms | 0.0% → 0.2% |    0ms → 20.0ms | `(anonymous)`                                    | `../output_base/external/rules_python+/python/private/py_exec_tools_toolchain.bzl:1`      |
|     new | +20.00ms | 0.0% → 0.2% |    0ms → 20.0ms | `_calculate_artifact_label_map`                  | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:936`                           |

##### Standard library

| Change |    Delta |           % |         Time | Function                               | Location                                                                  |
| -----: | -------: | ----------: | -----------: | -------------------------------------- | ------------------------------------------------------------------------- |
|    new | +10.00ms | 0.0% → 0.1% | 0ms → 10.0ms | `patch`                                | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143` |
|    new | +10.00ms | 0.0% → 0.1% | 0ms → 10.0ms | `_get_memory_inefficient_command_line` | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:30`                  |
|    new | +10.00ms | 0.0% → 0.1% | 0ms → 10.0ms | `dict_union`                           | `/virtual_builtins_bzl/common/util.bzl:17`                                |
|    new | +10.00ms | 0.0% → 0.1% | 0ms → 10.0ms | `_internal_exports`                    | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:62`                  |

#### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |           % |              Time | Function                         | Location                                                                               |
| ------: | -------: | ----------: | ----------------: | -------------------------------- | -------------------------------------------------------------------------------------- |
|  -56.3% | -90.00ms | 2.3% → 0.7% |  160.0ms → 70.0ms | `depset`                         | `<unknown>`                                                                            |
|  -37.5% | -90.00ms | 3.5% → 1.5% | 240.0ms → 150.0ms | `max`                            | `<unknown>`                                                                            |
|  -50.0% | -70.00ms | 2.0% → 0.7% |  140.0ms → 70.0ms | `is_enabled`                     | `<unknown>`                                                                            |
|  -77.8% | -70.00ms | 1.3% → 0.2% |   90.0ms → 20.0ms | `combine_cc_toolchain_variables` | `<unknown>`                                                                            |
|  -66.7% | -60.00ms | 1.3% → 0.3% |   90.0ms → 30.0ms | `append`                         | `<unknown>`                                                                            |
|  -85.7% | -60.00ms | 1.0% → 0.1% |   70.0ms → 10.0ms | `cc_toolchain_variables`         | `<unknown>`                                                                            |
|  -41.7% | -50.00ms | 1.7% → 0.7% |  120.0ms → 70.0ms | `glob`                           | `<unknown>`                                                                            |
|  -50.0% | -50.00ms | 1.5% → 0.5% |  100.0ms → 50.0ms | `cc_library`                     | `<unknown>`                                                                            |
|  -83.3% | -50.00ms | 0.9% → 0.1% |   60.0ms → 10.0ms | `alias`                          | `<unknown>`                                                                            |
|  -26.3% | -50.00ms | 2.8% → 1.4% | 190.0ms → 140.0ms | `_resource_set`                  | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`       |
|  -44.4% | -40.00ms | 1.3% → 0.5% |   90.0ms → 50.0ms | `label`                          | `<unknown>`                                                                            |
|  -66.7% | -40.00ms | 0.9% → 0.2% |   60.0ms → 20.0ms | `bool`                           | `<unknown>`                                                                            |
| removed | -40.00ms | 0.6% → 0.0% |      40.0ms → 0ms | `write`                          | `<unknown>`                                                                            |
|  -80.0% | -40.00ms | 0.7% → 0.1% |   50.0ms → 10.0ms | `_merge_compilation_contexts`    | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`                         |
|  -80.0% | -40.00ms | 0.7% → 0.1% |   50.0ms → 10.0ms | `get_artifact_name_for_category` | `<unknown>`                                                                            |
| removed | -40.00ms | 0.6% → 0.0% |      40.0ms → 0ms | `get_copts`                      | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365` |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `print`                          | `<unknown>`                                                                            |
|  -30.0% | -30.00ms | 1.5% → 0.7% |  100.0ms → 70.0ms | `rule`                           | `<unknown>`                                                                            |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `items`                          | `<unknown>`                                                                            |
|  -23.1% | -30.00ms | 1.9% → 1.0% | 130.0ms → 100.0ms | `download`                       | `<unknown>`                                                                            |

##### Native

|  Change |    Delta |           % |              Time | Function                         | Location    |
| ------: | -------: | ----------: | ----------------: | -------------------------------- | ----------- |
|  -56.3% | -90.00ms | 2.3% → 0.7% |  160.0ms → 70.0ms | `depset`                         | `<unknown>` |
|  -37.5% | -90.00ms | 3.5% → 1.5% | 240.0ms → 150.0ms | `max`                            | `<unknown>` |
|  -50.0% | -70.00ms | 2.0% → 0.7% |  140.0ms → 70.0ms | `is_enabled`                     | `<unknown>` |
|  -77.8% | -70.00ms | 1.3% → 0.2% |   90.0ms → 20.0ms | `combine_cc_toolchain_variables` | `<unknown>` |
|  -66.7% | -60.00ms | 1.3% → 0.3% |   90.0ms → 30.0ms | `append`                         | `<unknown>` |
|  -85.7% | -60.00ms | 1.0% → 0.1% |   70.0ms → 10.0ms | `cc_toolchain_variables`         | `<unknown>` |
|  -41.7% | -50.00ms | 1.7% → 0.7% |  120.0ms → 70.0ms | `glob`                           | `<unknown>` |
|  -50.0% | -50.00ms | 1.5% → 0.5% |  100.0ms → 50.0ms | `cc_library`                     | `<unknown>` |
|  -83.3% | -50.00ms | 0.9% → 0.1% |   60.0ms → 10.0ms | `alias`                          | `<unknown>` |
|  -44.4% | -40.00ms | 1.3% → 0.5% |   90.0ms → 50.0ms | `label`                          | `<unknown>` |
|  -66.7% | -40.00ms | 0.9% → 0.2% |   60.0ms → 20.0ms | `bool`                           | `<unknown>` |
| removed | -40.00ms | 0.6% → 0.0% |      40.0ms → 0ms | `write`                          | `<unknown>` |
|  -80.0% | -40.00ms | 0.7% → 0.1% |   50.0ms → 10.0ms | `get_artifact_name_for_category` | `<unknown>` |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `print`                          | `<unknown>` |
|  -30.0% | -30.00ms | 1.5% → 0.7% |  100.0ms → 70.0ms | `rule`                           | `<unknown>` |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `items`                          | `<unknown>` |
|  -23.1% | -30.00ms | 1.9% → 1.0% | 130.0ms → 100.0ms | `download`                       | `<unknown>` |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `create_header_info`             | `<unknown>` |
|  -75.0% | -30.00ms | 0.6% → 0.1% |   40.0ms → 10.0ms | `get_environment_variables`      | `<unknown>` |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `rpartition`                     | `<unknown>` |

##### Third-party

|  Change |    Delta |           % |              Time | Function                          | Location                                                                               |
| ------: | -------: | ----------: | ----------------: | --------------------------------- | -------------------------------------------------------------------------------------- |
|  -26.3% | -50.00ms | 2.8% → 1.4% | 190.0ms → 140.0ms | `_resource_set`                   | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`       |
|  -80.0% | -40.00ms | 0.7% → 0.1% |   50.0ms → 10.0ms | `_merge_compilation_contexts`     | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`                         |
| removed | -40.00ms | 0.6% → 0.0% |      40.0ms → 0ms | `get_copts`                       | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365` |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `create_linker_input`             | `../output_base/external/rules_cc+/cc/private/link/create_linker_input.bzl:31`         |
| removed | -20.00ms | 0.3% → 0.0% |      20.0ms → 0ms | `(anonymous)`                     | `../output_base/external/rules_rust+/rust/private/rust.bzl:1`                          |
| removed | -20.00ms | 0.3% → 0.0% |      20.0ms → 0ms | `dedent`                          | `../output_base/external/rules_rust+/rust/private/utils.bzl:425`                       |
| removed | -20.00ms | 0.3% → 0.0% |      20.0ms → 0ms | `accept`                          | `../output_base/external/rules_python+/python/private/version.bzl:122`                 |
| removed | -20.00ms | 0.3% → 0.0% |      20.0ms → 0ms | `_internal_toolchain_suite`       | `../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:107`      |
| removed | -20.00ms | 0.3% → 0.0% |      20.0ms → 0ms | `_check_no_repeated_srcs`         | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:522`      |
| removed | -20.00ms | 0.3% → 0.0% |      20.0ms → 0ms | `_get_cc_flags_make_variable`     | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:783`                        |
|  -66.7% | -20.00ms | 0.4% → 0.1% |   30.0ms → 10.0ms | `_get_linking_contexts_from_deps` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`                        |
| removed | -20.00ms | 0.3% → 0.0% |      20.0ms → 0ms | `_get_providers`                  | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:135`                        |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `(anonymous)`                     | `https://bcr.bazel.build/modules/abseil-cpp/20230802.1/MODULE.bazel:1`                 |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `(anonymous)`                     | `@@com_google_protobuf_previous_release+//:MODULE.bazel:1`                             |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `(anonymous)`                     | `https://bcr.bazel.build/modules/rules_java/9.1.0/MODULE.bazel:1`                      |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `(anonymous)`                     | `https://bcr.bazel.build/modules/buildozer/8.5.1/MODULE.bazel:1`                       |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `(anonymous)`                     | `https://bcr.bazel.build/modules/rules_proto/6.0.0-rc1/MODULE.bazel:1`                 |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `(anonymous)`                     | `../output_base/external/bazel_skylib+/rules/common_settings.bzl:1`                    |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `(anonymous)`                     | `../output_base/external/rules_cc+/cc/private/toolchain/cc_configure.bzl:1`            |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `(anonymous)`                     | `../output_base/external/rules_rust+/rust/private/rust_allocator_libraries.bzl:1`      |

##### Standard library

|  Change |    Delta |           % |            Time | Function                   | Location                                                                  |
| ------: | -------: | ----------: | --------------: | -------------------------- | ------------------------------------------------------------------------- |
| removed | -20.00ms | 0.3% → 0.0% |    20.0ms → 0ms | `get_default_canonical_id` | `../output_base/external/bazel_tools/tools/build_defs/repo/cache.bzl:39`  |
| removed | -20.00ms | 0.3% → 0.0% |    20.0ms → 0ms | `read_user_netrc`          | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:497` |
| removed | -10.00ms | 0.1% → 0.0% |    10.0ms → 0ms | `(anonymous)`              | `../output_base/external/bazel_tools/tools/build_defs/repo/cache.bzl:1`   |
|  -50.0% | -10.00ms | 0.3% → 0.1% | 20.0ms → 10.0ms | `(anonymous)`              | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1`    |
| removed | -10.00ms | 0.1% → 0.0% |    10.0ms → 0ms | `(anonymous)`              | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:1`                   |
| removed | -10.00ms | 0.1% → 0.0% |    10.0ms → 0ms | `_get_current_os_name`     | `/virtual_builtins_bzl/common/python/py_internal.bzl:52`                  |

#### Callers

Callers with the largest change in contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `download_and_extract` (`<unknown>`)

|  Change |   Delta |      % |          Time | Caller               | Location                                                                 |
| ------: | ------: | -----: | ------------: | -------------------- | ------------------------------------------------------------------------ |
| +316.4% | +3.480s | 100.0% | 1.10s → 4.58s | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `patch` (`<unknown>`)

| Change |     Delta |             % |          Time | Caller  | Location                                                                  |
| -----: | --------: | ------------: | ------------: | ------- | ------------------------------------------------------------------------- |
|    new | +110.00ms | 0.0% → 100.0% | 0ms → 110.0ms | `patch` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143` |

##### `create_cc_compile_action` (`<unknown>`)

|  Change |    Delta |             % |             Time | Caller                          | Location                                                                |
| ------: | -------: | ------------: | ---------------: | ------------------------------- | ----------------------------------------------------------------------- |
| +150.0% | +90.00ms | 42.9% → 71.4% | 60.0ms → 150.0ms | `_create_compile_source_action` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506` |
|  -25.0% | -20.00ms | 57.1% → 28.6% |  80.0ms → 60.0ms | `_create_cc_compile_actions`    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071` |

##### `use_repo` (`<unknown>`)

|  Change |    Delta |             % |         Time | Caller        | Location                                                                 |
| ------: | -------: | ------------: | -----------: | ------------- | ------------------------------------------------------------------------ |
|     new | +20.00ms |  0.0% → 40.0% | 0ms → 20.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_java/5.1.0/MODULE.bazel:1`        |
| removed | -10.00ms | 100.0% → 0.0% | 10.0ms → 0ms | `(anonymous)` | `./MODULE.bazel:1`                                                       |
|     new | +10.00ms |  0.0% → 20.0% | 0ms → 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_java/8.6.1/MODULE.bazel:1`        |
|     new | +10.00ms |  0.0% → 20.0% | 0ms → 10.0ms | `(anonymous)` | `@@rules_fuzzing+//:MODULE.bazel:1`                                      |
|     new | +10.00ms |  0.0% → 20.0% | 0ms → 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_foreign_cc/0.10.1/MODULE.bazel:1` |

##### `execute` (`<unknown>`)

|  Change |    Delta |             % |            Time | Caller                         | Location                                                                           |
| ------: | -------: | ------------: | --------------: | ------------------------------ | ---------------------------------------------------------------------------------- |
| +200.0% | +40.00ms | 50.0% → 75.0% | 20.0ms → 60.0ms | `_execute_internal`            | `../output_base/external/rules_python+/python/private/repo_utils.bzl:96 → 115`     |
| removed | -20.00ms |  50.0% → 0.0% |    20.0ms → 0ms | `_get_cxx_include_directories` | `../output_base/external/rules_cc+/cc/private/toolchain/unix_cc_configure.bzl:113` |
|     new | +10.00ms |  0.0% → 12.5% |    0ms → 10.0ms | `_is_clang`                    | `../output_base/external/rules_cc+/cc/private/toolchain/unix_cc_configure.bzl:272` |
|     new | +10.00ms |  0.0% → 12.5% |    0ms → 10.0ms | `_is_linker_option_supported`  | `../output_base/external/rules_cc+/cc/private/toolchain/unix_cc_configure.bzl:156` |

##### `_tokenize` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`)

|  Change |    Delta |      % |            Time | Caller                             | Location                                                        |
| ------: | -------: | -----: | --------------: | ---------------------------------- | --------------------------------------------------------------- |
| +133.3% | +40.00ms | 100.0% | 30.0ms → 70.0ms | `_expand_make_variables_for_copts` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:850` |

##### `_setup_common_compile_build_variables_internal` (`../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:209`)

| Change |    Delta |             % |         Time | Caller                                 | Location                                                                               |
| -----: | -------: | ------------: | -----------: | -------------------------------------- | -------------------------------------------------------------------------------------- |
|    new | +40.00ms | 0.0% → 100.0% | 0ms → 40.0ms | `setup_common_compile_build_variables` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186` |

##### `values` (`<unknown>`)

| Change |    Delta |            % |         Time | Caller          | Location                                                                   |
| -----: | -------: | -----------: | -----------: | --------------- | -------------------------------------------------------------------------- |
|    new | +20.00ms | 0.0% → 50.0% | 0ms → 20.0ms | `link_action`   | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25` |
|    new | +10.00ms | 0.0% → 25.0% | 0ms → 10.0ms | `parse_modules` | `../output_base/external/rules_python+/python/private/python.bzl:36`       |
|    new | +10.00ms | 0.0% → 25.0% | 0ms → 10.0ms | `_impl`         | `/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:94`               |

##### `join` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller                        | Location                                                               |
| ------: | -------: | -----------: | -----------: | ----------------------------- | ---------------------------------------------------------------------- |
| removed | -10.00ms | 50.0% → 0.0% | 10.0ms → 0ms | `dedent`                      | `../output_base/external/rules_rust+/rust/private/utils.bzl:425`       |
|     new | +10.00ms | 0.0% → 20.0% | 0ms → 10.0ms | `(anonymous)`                 | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1` |
|     new | +10.00ms | 0.0% → 20.0% | 0ms → 10.0ms | `_expand`                     | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:624`        |
|     new | +10.00ms | 0.0% → 20.0% | 0ms → 10.0ms | `_tokenize`                   | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`        |
|     new | +10.00ms | 0.0% → 20.0% | 0ms → 10.0ms | `_get_cc_flags_make_variable` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:783`        |

##### `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`)

| Change |    Delta |             % |         Time | Caller     | Location                                                         |
| -----: | -------: | ------------: | -----------: | ---------- | ---------------------------------------------------------------- |
|    new | +30.00ms | 0.0% → 100.0% | 0ms → 30.0ms | `_compile` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:440` |

##### `_init_cc_compilation_context` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`)

| Change |    Delta |             % |         Time | Caller    | Location                                                              |
| -----: | -------: | ------------: | -----------: | --------- | --------------------------------------------------------------------- |
|    new | +30.00ms | 0.0% → 100.0% | 0ms → 30.0ms | `compile` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96` |

##### `dynamic_library_soname` (`<unknown>`)

|  Change |    Delta |      % |            Time | Caller        | Location                                                                   |
| ------: | -------: | -----: | --------------: | ------------- | -------------------------------------------------------------------------- |
| +300.0% | +30.00ms | 100.0% | 10.0ms → 40.0ms | `link_action` | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25` |

##### `_collect_native_cc_libraries` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:259`)

| Change |    Delta |             % |         Time | Caller             | Location                                                                         |
| -----: | -------: | ------------: | -----------: | ------------------ | -------------------------------------------------------------------------------- |
|    new | +30.00ms | 0.0% → 100.0% | 0ms → 30.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `toolchain_type` (`<unknown>`)

| Change |    Delta |            % |         Time | Caller                 | Location                                                                     |
| -----: | -------: | -----------: | -----------: | ---------------------- | ---------------------------------------------------------------------------- |
|    new | +10.00ms | 0.0% → 33.3% | 0ms → 10.0ms | `(anonymous)`          | `../output_base/external/rules_rust+/rust/private/rust.bzl:1`                |
|    new | +10.00ms | 0.0% → 33.3% | 0ms → 10.0ms | `_ToolchainType_build` | `../output_base/external/rules_python+/python/private/rule_builders.bzl:251` |
|    new | +10.00ms | 0.0% → 33.3% | 0ms → 10.0ms | `(anonymous)`          | `../output_base/external/rules_shell+/shell/BUILD:1`                         |

##### `tag_class` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller        | Location                                                               |
| -----: | -------: | ------------: | -----------: | ------------- | ---------------------------------------------------------------------- |
|    new | +30.00ms | 0.0% → 100.0% | 0ms → 30.0ms | `(anonymous)` | `../output_base/external/rules_python+/python/extensions/config.bzl:1` |

##### `parse_filename` (`../output_base/external/rules_python+/python/private/pbs_manifest.bzl:3`)

| Change |    Delta |             % |         Time | Caller                   | Location                                                                    |
| -----: | -------: | ------------: | -----------: | ------------------------ | --------------------------------------------------------------------------- |
|    new | +30.00ms | 0.0% → 100.0% | 0ms → 30.0ms | `parse_runtime_manifest` | `../output_base/external/rules_python+/python/private/pbs_manifest.bzl:115` |

##### `decode` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller        | Location                                                      |
| -----: | -------: | ------------: | -----------: | ------------- | ------------------------------------------------------------- |
|    new | +30.00ms | 0.0% → 100.0% | 0ms → 30.0ms | `(anonymous)` | `../output_base/external/toml.bzl+/toml/private/decode.bzl:1` |

##### `startswith` (`<unknown>`)

| Change |    Delta |            % |         Time | Caller         | Location                                                  |
| -----: | -------: | -----------: | -----------: | -------------- | --------------------------------------------------------- |
|    new | +20.00ms | 0.0% → 66.7% | 0ms → 20.0ms | `_is_absolute` | `../output_base/external/bazel_skylib+/lib/paths.bzl:59`  |
|    new | +10.00ms | 0.0% → 33.3% | 0ms → 10.0ms | `_normalize`   | `../output_base/external/bazel_skylib+/lib/paths.bzl:100` |

##### `call` (`<unknown>`)

|  Change |    Delta |      % |            Time | Caller        | Location           |
| ------: | -------: | -----: | --------------: | ------------- | ------------------ |
| +200.0% | +20.00ms | 100.0% | 10.0ms → 30.0ms | `(anonymous)` | `./MODULE.bazel:1` |

##### `configure_features` (`<unknown>`)

|  Change |    Delta |      % |            Time | Caller               | Location                                                                                  |
| ------: | -------: | -----: | --------------: | -------------------- | ----------------------------------------------------------------------------------------- |
| +200.0% | +20.00ms | 100.0% | 10.0ms → 30.0ms | `configure_features` | `../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72` |

##### `per_file_copts` (`<unknown>`)

|  Change |    Delta |      % |            Time | Caller      | Location                                                                               |
| ------: | -------: | -----: | --------------: | ----------- | -------------------------------------------------------------------------------------- |
| +200.0% | +20.00ms | 100.0% | 10.0ms → 30.0ms | `get_copts` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365` |

##### `freeze` (`<unknown>`)

|  Change |    Delta |             % |            Time | Caller                                | Location                                                                              |
| ------: | -------: | ------------: | --------------: | ------------------------------------- | ------------------------------------------------------------------------------------- |
| +200.0% | +20.00ms | 50.0% → 75.0% | 10.0ms → 30.0ms | `create_compilation_outputs_internal` | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_outputs.bzl:46`  |
| removed | -10.00ms |  50.0% → 0.0% |    10.0ms → 0ms | `merge_lto_compilation_contexts`      | `../output_base/external/rules_cc+/cc/private/compile/lto_compilation_context.bzl:64` |
|     new | +10.00ms |  0.0% → 25.0% |    0ms → 10.0ms | `create_linker_input`                 | `../output_base/external/rules_cc+/cc/private/link/create_linker_input.bzl:31`        |

##### `compilation_mode` (`<unknown>`)

|  Change |    Delta |              % |            Time | Caller                 | Location                                                                         |
| ------: | -------: | -------------: | --------------: | ---------------------- | -------------------------------------------------------------------------------- |
| +100.0% | +10.00ms | 100.0% → 66.7% | 10.0ms → 20.0ms | `use_pic_for_binaries` | `../output_base/external/rules_cc+/cc/common/cc_helper_internal.bzl:415`         |
|     new | +10.00ms |   0.0% → 33.3% |    0ms → 10.0ms | `_create_action`       | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |

##### `declare_shareable_artifact` (`<unknown>`)

|  Change |    Delta |      % |            Time | Caller                    | Location                                                                            |
| ------: | -------: | -----: | --------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| +200.0% | +20.00ms | 100.0% | 10.0ms → 30.0ms | `_compute_public_headers` | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:52` |

##### `split` (`<unknown>`)

| Change |    Delta |            % |         Time | Caller                   | Location                                                                    |
| -----: | -------: | -----------: | -----------: | ------------------------ | --------------------------------------------------------------------------- |
|    new | +10.00ms | 0.0% → 50.0% | 0ms → 10.0ms | `parse_runtime_manifest` | `../output_base/external/rules_python+/python/private/pbs_manifest.bzl:115` |
|    new | +10.00ms | 0.0% → 50.0% | 0ms → 10.0ms | `_normalize`             | `../output_base/external/bazel_skylib+/lib/paths.bzl:100`                   |

##### `read` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller                        | Location                                                              |
| -----: | -------: | ------------: | -----------: | ----------------------------- | --------------------------------------------------------------------- |
|    new | +20.00ms | 0.0% → 100.0% | 0ms → 20.0ms | `_populate_from_pbs_manifest` | `../output_base/external/rules_python+/python/private/python.bzl:757` |

##### `configure_features` (`../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72`)

|  Change |    Delta |      % |            Time | Caller             | Location                                                                         |
| ------: | -------: | -----: | --------------: | ------------------ | -------------------------------------------------------------------------------- |
| +100.0% | +20.00ms | 100.0% | 20.0ms → 40.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `link_action` (`../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`)

|  Change |    Delta |              % |            Time | Caller                              | Location                                                                      |
| ------: | -------: | -------------: | --------------: | ----------------------------------- | ----------------------------------------------------------------------------- |
| +100.0% | +10.00ms | 100.0% → 66.7% | 10.0ms → 20.0ms | `_create_action_for_static_library` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613` |
|     new | +10.00ms |   0.0% → 33.3% |    0ms → 10.0ms | `_create_dynamic_link_actions`      | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245` |

##### `create_cc_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`)

| Change |    Delta |             % |         Time | Caller                                            | Location                                                                                                   |
| -----: | -------: | ------------: | -----------: | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
|    new | +20.00ms | 0.0% → 100.0% | 0ms → 20.0ms | `create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |

##### `finalize_link_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`)

|  Change |    Delta |      % |            Time | Caller        | Location                                                                   |
| ------: | -------: | -----: | --------------: | ------------- | -------------------------------------------------------------------------- |
| +100.0% | +20.00ms | 100.0% | 20.0ms → 40.0ms | `link_action` | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25` |

##### `_flat_depset` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:396`)

| Change |    Delta |             % |         Time | Caller                        | Location                                                       |
| -----: | -------: | ------------: | -----------: | ----------------------------- | -------------------------------------------------------------- |
|    new | +20.00ms | 0.0% → 100.0% | 0ms → 20.0ms | `_merge_compilation_contexts` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410` |

##### `_enabled` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:49`)

| Change |    Delta |             % |         Time | Caller                         | Location                                                                             |
| -----: | -------: | ------------: | -----------: | ------------------------------ | ------------------------------------------------------------------------------------ |
|    new | +20.00ms | 0.0% → 100.0% | 0ms → 20.0ms | `_init_cc_compilation_context` | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371` |

##### `_copts_from_options` (`../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:391`)

|  Change |    Delta |      % |            Time | Caller      | Location                                                                               |
| ------: | -------: | -----: | --------------: | ----------- | -------------------------------------------------------------------------------------- |
| +200.0% | +20.00ms | 100.0% | 10.0ms → 30.0ms | `get_copts` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365` |

##### `_join` (`../output_base/external/bazel_skylib+/lib/paths.bzl:70`)

|  Change |    Delta |             % |         Time | Caller                       | Location                                                                            |
| ------: | -------: | ------------: | -----------: | ---------------------------- | ----------------------------------------------------------------------------------- |
|     new | +20.00ms |  0.0% → 66.7% | 0ms → 20.0ms | `_compute_public_headers`    | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:52` |
|     new | +10.00ms |  0.0% → 33.3% | 0ms → 10.0ms | `_map_linkstamps_to_outputs` | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:244`         |
| removed | -10.00ms | 100.0% → 0.0% | 10.0ms → 0ms | `get_relative_path`          | `../output_base/external/rules_cc+/cc/common/cc_helper_internal.bzl:439`            |

##### `_tool_versions_from_manifest_entries` (`../output_base/external/rules_python+/python/versions.bzl:341`)

| Change |    Delta |             % |         Time | Caller        | Location                                                      |
| -----: | -------: | ------------: | -----------: | ------------- | ------------------------------------------------------------- |
|    new | +20.00ms | 0.0% → 100.0% | 0ms → 20.0ms | `(anonymous)` | `../output_base/external/rules_python+/python/versions.bzl:1` |

##### `_calculate_artifact_label_map` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:936`)

| Change |    Delta |             % |         Time | Caller      | Location                                                        |
| -----: | -------: | ------------: | -----------: | ----------- | --------------------------------------------------------------- |
|    new | +20.00ms | 0.0% → 100.0% | 0ms → 20.0ms | `_get_srcs` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:959` |

##### `patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143`)

| Change |    Delta |             % |         Time | Caller               | Location                                                                 |
| -----: | -------: | ------------: | -----------: | -------------------- | ------------------------------------------------------------------------ |
|    new | +10.00ms | 0.0% → 100.0% | 0ms → 10.0ms | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `_get_memory_inefficient_command_line` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:30`)

| Change |    Delta |             % |         Time | Caller                                 | Location                                                         |
| -----: | -------: | ------------: | -----------: | -------------------------------------- | ---------------------------------------------------------------- |
|    new | +10.00ms | 0.0% → 100.0% | 0ms → 10.0ms | `_get_memory_inefficient_command_line` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:167` |

##### `dict_union` (`/virtual_builtins_bzl/common/util.bzl:17`)

| Change |    Delta |             % |         Time | Caller        | Location                              |
| -----: | -------: | ------------: | -----------: | ------------- | ------------------------------------- |
|    new | +10.00ms | 0.0% → 100.0% | 0ms → 10.0ms | `(anonymous)` | `/virtual_builtins_bzl/exports.bzl:1` |

##### `_internal_exports` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:62`)

| Change |    Delta |             % |         Time | Caller        | Location                                                         |
| -----: | -------: | ------------: | -----------: | ------------- | ---------------------------------------------------------------- |
|    new | +10.00ms | 0.0% → 100.0% | 0ms → 10.0ms | `(anonymous)` | `../output_base/external/rules_cc+/cc/private/cc_internal.bzl:1` |

##### `depset` (`<unknown>`)

|  Change |    Delta |             % |            Time | Caller                        | Location                                                                        |
| ------: | -------: | ------------: | --------------: | ----------------------------- | ------------------------------------------------------------------------------- |
| removed | -40.00ms |  25.0% → 0.0% |    40.0ms → 0ms | `_flat_depset`                | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:396`                  |
|  -66.7% | -20.00ms | 18.8% → 14.3% | 30.0ms → 10.0ms | `_merge_compilation_contexts` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`                  |
| removed | -10.00ms |   6.3% → 0.0% |    10.0ms → 0ms | `merge_linking_contexts`      | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:197`                  |
| removed | -10.00ms |   6.3% → 0.0% |    10.0ms → 0ms | `_merge_output_groups`        | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:121`                 |
| +100.0% | +10.00ms |  6.3% → 28.6% | 10.0ms → 20.0ms | `finalize_link_action`        | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25` |

##### `max` (`<unknown>`)

| Change |    Delta |      % |              Time | Caller          | Location                                                                         |
| -----: | -------: | -----: | ----------------: | --------------- | -------------------------------------------------------------------------------- |
| -37.5% | -90.00ms | 100.0% | 240.0ms → 150.0ms | `_resource_set` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462` |

##### `is_enabled` (`<unknown>`)

|  Change |    Delta |            % |            Time | Caller                           | Location                                                                               |
| ------: | -------: | -----------: | --------------: | -------------------------------- | -------------------------------------------------------------------------------------- |
| removed | -30.00ms | 21.4% → 0.0% |    30.0ms → 0ms | `_is_enabled`                    | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:161`                       |
|     new | +20.00ms | 0.0% → 28.6% |    0ms → 20.0ms | `_create_dynamic_link_actions`   | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`          |
| removed | -10.00ms |  7.1% → 0.0% |    10.0ms → 0ms | `_should_provide_header_modules` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:492`                 |
| removed | -10.00ms |  7.1% → 0.0% |    10.0ms → 0ms | `_setup_fdo_build_variables`     | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:428` |
|  -50.0% | -10.00ms |        14.3% | 20.0ms → 10.0ms | `compile`                        | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`                  |

##### `combine_cc_toolchain_variables` (`<unknown>`)

|  Change |    Delta |             % |            Time | Caller                                 | Location                                                                               |
| ------: | -------: | ------------: | --------------: | -------------------------------------- | -------------------------------------------------------------------------------------- |
|  -85.7% | -60.00ms | 77.8% → 50.0% | 70.0ms → 10.0ms | `setup_common_compile_build_variables` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186` |
| removed | -20.00ms |  22.2% → 0.0% |    20.0ms → 0ms | `_create_compile_source_action`        | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`                |
|     new | +10.00ms |  0.0% → 50.0% |    0ms → 10.0ms | `setup_common_lto_variables`           | `../output_base/external/rules_cc+/cc/private/link/lto_backends.bzl:260`               |

##### `append` (`<unknown>`)

|  Change |    Delta |             % |            Time | Caller                            | Location                                                              |
| ------: | -------: | ------------: | --------------: | --------------------------------- | --------------------------------------------------------------------- |
| removed | -50.00ms |  55.6% → 0.0% |    50.0ms → 0ms | `_get_linking_contexts_from_deps` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`       |
| +100.0% | +10.00ms | 11.1% → 66.7% | 10.0ms → 20.0ms | `_open_context`                   | `../output_base/external/rules_python+/python/private/version.bzl:55` |
| removed | -10.00ms |  11.1% → 0.0% |    10.0ms → 0ms | `bzl_library`                     | `../output_base/external/bazel_lib+/bzl_library.bzl:47`               |
| removed | -10.00ms |  11.1% → 0.0% |    10.0ms → 0ms | `_normalize`                      | `../output_base/external/bazel_skylib+/lib/paths.bzl:100`             |

##### `cc_toolchain_variables` (`<unknown>`)

|  Change |    Delta |              % |            Time | Caller                                           | Location                                                                               |
| ------: | -------: | -------------: | --------------: | ------------------------------------------------ | -------------------------------------------------------------------------------------- |
| removed | -30.00ms |   42.9% → 0.0% |    30.0ms → 0ms | `get_specific_compile_build_variables`           | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:264` |
| removed | -20.00ms |   28.6% → 0.0% |    20.0ms → 0ms | `_setup_common_compile_build_variables_internal` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:209` |
|  -50.0% | -10.00ms | 28.6% → 100.0% | 20.0ms → 10.0ms | `_create_action`                                 | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`       |

##### `glob` (`<unknown>`)

|  Change |    Delta |             % |            Time | Caller        | Location                                                              |
| ------: | -------: | ------------: | --------------: | ------------- | --------------------------------------------------------------------- |
| removed | -20.00ms |  16.7% → 0.0% |    20.0ms → 0ms | `(anonymous)` | `../output_base/external/rules_kotlin+/kotlin/internal/BUILD.bazel:1` |
|  -50.0% | -10.00ms | 16.7% → 14.3% | 20.0ms → 10.0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/settings/BUILD.bazel:1`     |
| removed | -10.00ms |   8.3% → 0.0% |    10.0ms → 0ms | `(anonymous)` | `../output_base/external/platforms/host/BUILD:1`                      |
| removed | -10.00ms |   8.3% → 0.0% |    10.0ms → 0ms | `(anonymous)` | `../output_base/external/bazel_tools/tools/res/BUILD:1`               |
| removed | -10.00ms |   8.3% → 0.0% |    10.0ms → 0ms | `(anonymous)` | `../output_base/external/rules_python+/python/BUILD.bazel:1`          |

##### `cc_library` (`<unknown>`)

| Change |    Delta |      % |             Time | Caller       | Location                                                 |
| -----: | -------: | -----: | ---------------: | ------------ | -------------------------------------------------------- |
| -50.0% | -50.00ms | 100.0% | 100.0ms → 50.0ms | `cc_library` | `../output_base/external/rules_cc+/cc/cc_library.bzl:18` |

##### `alias` (`<unknown>`)

|  Change |    Delta |              % |            Time | Caller                     | Location                                                                                                       |
| ------: | -------: | -------------: | --------------: | -------------------------- | -------------------------------------------------------------------------------------------------------------- |
| removed | -20.00ms |   33.3% → 0.0% |    20.0ms → 0ms | `_config_setting_or_group` | `../output_base/external/bazel_skylib+/lib/selects.bzl:145`                                                    |
|  -50.0% | -10.00ms | 33.3% → 100.0% | 20.0ms → 10.0ms | `(anonymous)`              | `./BUILD.bazel:1`                                                                                              |
| removed | -10.00ms |   16.7% → 0.0% |    10.0ms → 0ms | `(anonymous)`              | `../output_base/external/rules_java+/toolchains/BUILD:1`                                                       |
| removed | -10.00ms |   16.7% → 0.0% |    10.0ms → 0ms | `(anonymous)`              | `../output_base/external/rules_java++toolchains+remotejdk11_linux_aarch64_toolchain_config_repo/BUILD.bazel:1` |

##### `label` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller            | Location                                                                            |
| ------: | -------: | -----------: | -----------: | ----------------- | ----------------------------------------------------------------------------------- |
| removed | -20.00ms | 22.2% → 0.0% | 20.0ms → 0ms | `(anonymous)`     | `../output_base/external/rules_python+/python/private/py_interpreter_program.bzl:1` |
| removed | -20.00ms | 22.2% → 0.0% | 20.0ms → 0ms | `(anonymous)`     | `../output_base/external/rules_rust+/rust/toolchain.bzl:1`                          |
|     new | +20.00ms | 0.0% → 40.0% | 0ms → 20.0ms | `(anonymous)`     | `../output_base/external/rules_rust+/rust/private/rust.bzl:1`                       |
| removed | -10.00ms | 11.1% → 0.0% | 10.0ms → 0ms | `_get_def_parser` | `../output_base/external/rules_cc+/cc/common/semantics.bzl:61`                      |
| removed | -10.00ms | 11.1% → 0.0% | 10.0ms → 0ms | `(anonymous)`     | `../output_base/external/rules_cc+/cc/toolchains/impl/toolchain_config.bzl:1`       |

##### `bool` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller                  | Location                                                                   |
| ------: | -------: | -----------: | -----------: | ----------------------- | -------------------------------------------------------------------------- |
| removed | -40.00ms | 66.7% → 0.0% | 40.0ms → 0ms | `link_action`           | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25` |
| removed | -20.00ms | 33.3% → 0.0% | 20.0ms → 0ms | `(anonymous)`           | `../output_base/external/rules_python+/python/private/python.bzl:1`        |
|     new | +10.00ms | 0.0% → 50.0% | 0ms → 10.0ms | `_config_setting_group` | `../output_base/external/bazel_skylib+/lib/selects.bzl:79`                 |
|     new | +10.00ms | 0.0% → 50.0% | 0ms → 10.0ms | `(anonymous)`           | `../output_base/external/rules_java+/java/common/rules/java_binary.bzl:1`  |

##### `write` (`<unknown>`)

|  Change |    Delta |             % |         Time | Caller                   | Location                                                                 |
| ------: | -------: | ------------: | -----------: | ------------------------ | ------------------------------------------------------------------------ |
| removed | -40.00ms | 100.0% → 0.0% | 40.0ms → 0ms | `_package_metadata_impl` | `../output_base/external/package_metadata+/rules/package_metadata.bzl:8` |

##### `_merge_compilation_contexts` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`)

| Change |    Delta |      % |            Time | Caller                       | Location                                                       |
| -----: | -------: | -----: | --------------: | ---------------------------- | -------------------------------------------------------------- |
| -80.0% | -40.00ms | 100.0% | 50.0ms → 10.0ms | `create_compilation_context` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276` |

##### `get_artifact_name_for_category` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller                          | Location                                                                |
| ------: | -------: | -----------: | -----------: | ------------------------------- | ----------------------------------------------------------------------- |
| removed | -30.00ms | 60.0% → 0.0% | 30.0ms → 0ms | `_create_compile_source_action` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506` |
| removed | -10.00ms | 20.0% → 0.0% | 10.0ms → 0ms | `_create_cc_compile_actions`    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071` |

##### `get_copts` (`../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365`)

|  Change |    Delta |             % |         Time | Caller                          | Location                                                                |
| ------: | -------: | ------------: | -----------: | ------------------------------- | ----------------------------------------------------------------------- |
| removed | -40.00ms | 100.0% → 0.0% | 40.0ms → 0ms | `_create_compile_source_action` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506` |

##### `print` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller        | Location                                                                 |
| ------: | -------: | -----------: | -----------: | ------------- | ------------------------------------------------------------------------ |
| removed | -20.00ms | 66.7% → 0.0% | 20.0ms → 0ms | `(anonymous)` | `https://bcr.bazel.build/modules/gazelle/0.27.0/MODULE.bazel:1`          |
| removed | -10.00ms | 33.3% → 0.0% | 10.0ms → 0ms | `_log`        | `../output_base/external/rules_python+/python/private/repo_utils.bzl:73` |

##### `rule` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller        | Location                                                                      |
| ------: | -------: | -----------: | -----------: | ------------- | ----------------------------------------------------------------------------- |
| removed | -20.00ms | 20.0% → 0.0% | 20.0ms → 0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/private/rust.bzl:1`                 |
| removed | -20.00ms | 20.0% → 0.0% | 20.0ms → 0ms | `_Rule_build` | `../output_base/external/rules_python+/python/private/rule_builders.bzl:536`  |
|     new | +20.00ms | 0.0% → 28.6% | 0ms → 20.0ms | `(anonymous)` | `../output_base/external/rules_cc+/cc/private/rules_impl/objc_import.bzl:1`   |
| removed | -10.00ms | 10.0% → 0.0% | 10.0ms → 0ms | `(anonymous)` | `../output_base/external/rules_cc+/cc/toolchains/impl/toolchain_config.bzl:1` |
| removed | -10.00ms | 10.0% → 0.0% | 10.0ms → 0ms | `(anonymous)` | `../output_base/external/rules_python+/python/current_py_toolchain.bzl:1`     |

##### `items` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller         | Location                                                                     |
| ------: | -------: | -----------: | -----------: | -------------- | ---------------------------------------------------------------------------- |
| removed | -20.00ms | 66.7% → 0.0% | 20.0ms → 0ms | `_map_to_list` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:930`              |
| removed | -10.00ms | 33.3% → 0.0% | 10.0ms → 0ms | `_Rule_new`    | `../output_base/external/rules_python+/python/private/rule_builders.bzl:491` |

##### `download` (`<unknown>`)

|  Change |    Delta |             % |            Time | Caller                        | Location                                                                 |
| ------: | -------: | ------------: | --------------: | ----------------------------- | ------------------------------------------------------------------------ |
|  -83.3% | -50.00ms | 46.2% → 10.0% | 60.0ms → 10.0ms | `fetch_sdks_by_version`       | `../output_base/external/rules_go+/go/private/sdk.bzl:573`               |
|  +80.0% | +40.00ms | 38.5% → 90.0% | 50.0ms → 90.0ms | `_download_patch`             | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73` |
| removed | -20.00ms |  15.4% → 0.0% |    20.0ms → 0ms | `_buf_download_releases_impl` | `../output_base/external/rules_buf+/buf/internal/toolchain.bzl:99`       |

##### `create_header_info` (`<unknown>`)

|  Change |    Delta |             % |         Time | Caller                       | Location                                                       |
| ------: | -------: | ------------: | -----------: | ---------------------------- | -------------------------------------------------------------- |
| removed | -30.00ms | 100.0% → 0.0% | 30.0ms → 0ms | `create_compilation_context` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276` |

##### `get_environment_variables` (`<unknown>`)

| Change |    Delta |      % |            Time | Caller                       | Location                                                 |
| -----: | -------: | -----: | --------------: | ---------------------------- | -------------------------------------------------------- |
| -75.0% | -30.00ms | 100.0% | 40.0ms → 10.0ms | `_get_environment_variables` | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:33` |

##### `rpartition` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller      | Location                                                 |
| ------: | -------: | -----------: | -----------: | ----------- | -------------------------------------------------------- |
| removed | -20.00ms | 66.7% → 0.0% | 20.0ms → 0ms | `_basename` | `../output_base/external/bazel_skylib+/lib/paths.bzl:22` |
| removed | -10.00ms | 33.3% → 0.0% | 10.0ms → 0ms | `_dirname`  | `../output_base/external/bazel_skylib+/lib/paths.bzl:38` |

##### `create_linker_input` (`../output_base/external/rules_cc+/cc/private/link/create_linker_input.bzl:31`)

|  Change |    Delta |            % |         Time | Caller                                            | Location                                                                                                   |
| ------: | -------: | -----------: | -----------: | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| removed | -20.00ms | 66.7% → 0.0% | 20.0ms → 0ms | `_build_linking_context_from_libraries`           | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:268`                                            |
| removed | -10.00ms | 33.3% → 0.0% | 10.0ms → 0ms | `create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |

##### `dedent` (`../output_base/external/rules_rust+/rust/private/utils.bzl:425`)

|  Change |    Delta |             % |         Time | Caller        | Location                                                      |
| ------: | -------: | ------------: | -----------: | ------------- | ------------------------------------------------------------- |
| removed | -20.00ms | 100.0% → 0.0% | 20.0ms → 0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/private/rust.bzl:1` |

##### `accept` (`../output_base/external/rules_python+/python/private/version.bzl:122`)

|  Change |    Delta |             % |         Time | Caller          | Location                                                               |
| ------: | -------: | ------------: | -----------: | --------------- | ---------------------------------------------------------------------- |
| removed | -20.00ms | 100.0% → 0.0% | 20.0ms → 0ms | `accept_digits` | `../output_base/external/rules_python+/python/private/version.bzl:191` |

##### `_internal_toolchain_suite` (`../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:107`)

|  Change |    Delta |             % |         Time | Caller               | Location                                                                         |
| ------: | -------: | ------------: | -----------: | -------------------- | -------------------------------------------------------------------------------- |
| removed | -20.00ms | 100.0% → 0.0% | 20.0ms → 0ms | `py_toolchain_suite` | `../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:30` |

##### `_check_no_repeated_srcs` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:522`)

|  Change |    Delta |             % |         Time | Caller             | Location                                                                         |
| ------: | -------: | ------------: | -----------: | ------------------ | -------------------------------------------------------------------------------- |
| removed | -20.00ms | 100.0% → 0.0% | 20.0ms → 0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `_get_cc_flags_make_variable` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:783`)

|  Change |    Delta |             % |         Time | Caller             | Location                                                                         |
| ------: | -------: | ------------: | -----------: | ------------------ | -------------------------------------------------------------------------------- |
| removed | -20.00ms | 100.0% → 0.0% | 20.0ms → 0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `_get_linking_contexts_from_deps` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`)

| Change |    Delta |      % |            Time | Caller             | Location                                                                         |
| -----: | -------: | -----: | --------------: | ------------------ | -------------------------------------------------------------------------------- |
| -66.7% | -20.00ms | 100.0% | 30.0ms → 10.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `_get_providers` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:135`)

|  Change |    Delta |             % |         Time | Caller             | Location                                                                         |
| ------: | -------: | ------------: | -----------: | ------------------ | -------------------------------------------------------------------------------- |
| removed | -20.00ms | 100.0% → 0.0% | 20.0ms → 0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `get_default_canonical_id` (`../output_base/external/bazel_tools/tools/build_defs/repo/cache.bzl:39`)

|  Change |    Delta |             % |         Time | Caller               | Location                                                                 |
| ------: | -------: | ------------: | -----------: | -------------------- | ------------------------------------------------------------------------ |
| removed | -20.00ms | 100.0% → 0.0% | 20.0ms → 0ms | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `read_user_netrc` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:497`)

|  Change |    Delta |             % |         Time | Caller     | Location                                                                  |
| ------: | -------: | ------------: | -----------: | ---------- | ------------------------------------------------------------------------- |
| removed | -20.00ms | 100.0% → 0.0% | 20.0ms → 0ms | `get_auth` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:519` |

##### `_get_current_os_name` (`/virtual_builtins_bzl/common/python/py_internal.bzl:52`)

|  Change |    Delta |             % |         Time | Caller   | Location                                                      |
| ------: | -------: | ------------: | -----------: | -------- | ------------------------------------------------------------- |
| removed | -10.00ms | 100.0% → 0.0% | 10.0ms → 0ms | `lambda` | `/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:337` |

### Total time

#### Regressions

Functions with the largest increase in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time | Function                           | Location                                                                                  |
| ------: | --------: | ------------: | ----------------: | ---------------------------------- | ----------------------------------------------------------------------------------------- |
| +287.2% |   +3.590s | 18.2% → 49.4% |     1.25s → 4.84s | `_http_archive_impl`               | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`                  |
| +316.4% |   +3.480s | 16.0% → 46.8% |     1.10s → 4.58s | `download_and_extract`             | `<unknown>`                                                                               |
| +283.3% | +170.00ms |   0.9% → 2.3% |  60.0ms → 230.0ms | `patch`                            | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143`                 |
|  +47.8% | +110.00ms |   3.3% → 3.5% | 230.0ms → 340.0ms | `_create_dynamic_link_actions`     | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`             |
|     new | +110.00ms |   0.0% → 1.1% |     0ms → 110.0ms | `patch`                            | `<unknown>`                                                                               |
|     new |  +80.00ms |   0.0% → 0.8% |      0ms → 80.0ms | `(anonymous)`                      | `../output_base/external/rules_python+/python/versions.bzl:1`                             |
|  +11.1% |  +70.00ms |   9.2% → 7.2% | 630.0ms → 700.0ms | `create_cc_link_actions`           | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`              |
|  +50.0% |  +70.00ms |   2.0% → 2.1% | 140.0ms → 210.0ms | `create_cc_compile_action`         | `<unknown>`                                                                               |
| +350.0% |  +70.00ms |   0.3% → 0.9% |   20.0ms → 90.0ms | `_compute_public_headers`          | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:52`       |
|  +83.3% |  +50.00ms |   0.9% → 1.1% |  60.0ms → 110.0ms | `parse_modules`                    | `../output_base/external/rules_python+/python/private/python.bzl:34 → 36`                 |
| +125.0% |  +50.00ms |   0.6% → 0.9% |   40.0ms → 90.0ms | `configure_features`               | `../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72` |
|  +71.4% |  +50.00ms |   1.0% → 1.2% |  70.0ms → 120.0ms | `_expand_make_variables_for_copts` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:850`                           |
|     new |  +50.00ms |   0.0% → 0.5% |      0ms → 50.0ms | `parse_runtime_manifest`           | `../output_base/external/rules_python+/python/private/pbs_manifest.bzl:115`               |
|     new |  +50.00ms |   0.0% → 0.5% |      0ms → 50.0ms | `_populate_from_pbs_manifest`      | `../output_base/external/rules_python+/python/private/python.bzl:757`                     |
| +400.0% |  +40.00ms |   0.1% → 0.5% |   10.0ms → 50.0ms | `use_repo`                         | `<unknown>`                                                                               |
| +400.0% |  +40.00ms |   0.1% → 0.5% |   10.0ms → 50.0ms | `(anonymous)`                      | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_toolchain.bzl:1`              |
|  +66.7% |  +40.00ms |   0.9% → 1.0% |  60.0ms → 100.0ms | `_get_toolchain_config`            | `../output_base/external/rules_python+/python/private/python.bzl:743 → 835`               |
|  +57.1% |  +40.00ms |   1.0% → 1.1% |  70.0ms → 110.0ms | `_python_impl`                     | `../output_base/external/rules_python+/python/private/python.bzl:234 → 218`               |
|  +80.0% |  +40.00ms |   0.7% → 0.9% |   50.0ms → 90.0ms | `_download_patch`                  | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73`                  |
| +100.0% |  +40.00ms |   0.6% → 0.8% |   40.0ms → 80.0ms | `execute`                          | `<unknown>`                                                                               |

##### Native

|  Change |     Delta |             % |              Time | Function                     | Location    |
| ------: | --------: | ------------: | ----------------: | ---------------------------- | ----------- |
| +316.4% |   +3.480s | 16.0% → 46.8% |     1.10s → 4.58s | `download_and_extract`       | `<unknown>` |
|     new | +110.00ms |   0.0% → 1.1% |     0ms → 110.0ms | `patch`                      | `<unknown>` |
|  +50.0% |  +70.00ms |   2.0% → 2.1% | 140.0ms → 210.0ms | `create_cc_compile_action`   | `<unknown>` |
| +400.0% |  +40.00ms |   0.1% → 0.5% |   10.0ms → 50.0ms | `use_repo`                   | `<unknown>` |
| +100.0% |  +40.00ms |   0.6% → 0.8% |   40.0ms → 80.0ms | `execute`                    | `<unknown>` |
|     new |  +40.00ms |   0.0% → 0.4% |      0ms → 40.0ms | `values`                     | `<unknown>` |
| +150.0% |  +30.00ms |   0.3% → 0.5% |   20.0ms → 50.0ms | `join`                       | `<unknown>` |
| +300.0% |  +30.00ms |   0.1% → 0.4% |   10.0ms → 40.0ms | `dynamic_library_soname`     | `<unknown>` |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `toolchain_type`             | `<unknown>` |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `tag_class`                  | `<unknown>` |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `decode`                     | `<unknown>` |
|     new |  +30.00ms |   0.0% → 0.3% |      0ms → 30.0ms | `startswith`                 | `<unknown>` |
| +200.0% |  +20.00ms |   0.1% → 0.3% |   10.0ms → 30.0ms | `call`                       | `<unknown>` |
| +200.0% |  +20.00ms |   0.1% → 0.3% |   10.0ms → 30.0ms | `configure_features`         | `<unknown>` |
| +200.0% |  +20.00ms |   0.1% → 0.3% |   10.0ms → 30.0ms | `per_file_copts`             | `<unknown>` |
| +100.0% |  +20.00ms |   0.3% → 0.4% |   20.0ms → 40.0ms | `freeze`                     | `<unknown>` |
| +200.0% |  +20.00ms |   0.1% → 0.3% |   10.0ms → 30.0ms | `compilation_mode`           | `<unknown>` |
| +200.0% |  +20.00ms |   0.1% → 0.3% |   10.0ms → 30.0ms | `declare_shareable_artifact` | `<unknown>` |
|     new |  +20.00ms |   0.0% → 0.2% |      0ms → 20.0ms | `split`                      | `<unknown>` |
|     new |  +20.00ms |   0.0% → 0.2% |      0ms → 20.0ms | `read`                       | `<unknown>` |

##### Third-party

|  Change |     Delta |            % |              Time | Function                                           | Location                                                                                                   |
| ------: | --------: | -----------: | ----------------: | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
|  +47.8% | +110.00ms |  3.3% → 3.5% | 230.0ms → 340.0ms | `_create_dynamic_link_actions`                     | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`                              |
|     new |  +80.00ms |  0.0% → 0.8% |      0ms → 80.0ms | `(anonymous)`                                      | `../output_base/external/rules_python+/python/versions.bzl:1`                                              |
|  +11.1% |  +70.00ms |  9.2% → 7.2% | 630.0ms → 700.0ms | `create_cc_link_actions`                           | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`                               |
| +350.0% |  +70.00ms |  0.3% → 0.9% |   20.0ms → 90.0ms | `_compute_public_headers`                          | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:52`                        |
|  +83.3% |  +50.00ms |  0.9% → 1.1% |  60.0ms → 110.0ms | `parse_modules`                                    | `../output_base/external/rules_python+/python/private/python.bzl:34 → 36`                                  |
| +125.0% |  +50.00ms |  0.6% → 0.9% |   40.0ms → 90.0ms | `configure_features`                               | `../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72`                  |
|  +71.4% |  +50.00ms |  1.0% → 1.2% |  70.0ms → 120.0ms | `_expand_make_variables_for_copts`                 | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:850`                                            |
|     new |  +50.00ms |  0.0% → 0.5% |      0ms → 50.0ms | `parse_runtime_manifest`                           | `../output_base/external/rules_python+/python/private/pbs_manifest.bzl:115`                                |
|     new |  +50.00ms |  0.0% → 0.5% |      0ms → 50.0ms | `_populate_from_pbs_manifest`                      | `../output_base/external/rules_python+/python/private/python.bzl:757`                                      |
| +400.0% |  +40.00ms |  0.1% → 0.5% |   10.0ms → 50.0ms | `(anonymous)`                                      | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_toolchain.bzl:1`                               |
|  +66.7% |  +40.00ms |  0.9% → 1.0% |  60.0ms → 100.0ms | `_get_toolchain_config`                            | `../output_base/external/rules_python+/python/private/python.bzl:743 → 835`                                |
|  +57.1% |  +40.00ms |  1.0% → 1.1% |  70.0ms → 110.0ms | `_python_impl`                                     | `../output_base/external/rules_python+/python/private/python.bzl:234 → 218`                                |
| +200.0% |  +40.00ms |  0.3% → 0.6% |   20.0ms → 60.0ms | `_execute_internal`                                | `../output_base/external/rules_python+/python/private/repo_utils.bzl:96 → 115`                             |
| +200.0% |  +40.00ms |  0.3% → 0.6% |   20.0ms → 60.0ms | `_execute_unchecked`                               | `../output_base/external/rules_python+/python/private/repo_utils.bzl:201 → 220`                            |
|  +80.0% |  +40.00ms |  0.7% → 0.9% |   50.0ms → 90.0ms | `_tokenize`                                        | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`                                            |
|     new |  +40.00ms |  0.0% → 0.4% |      0ms → 40.0ms | `parse_filename`                                   | `../output_base/external/rules_python+/python/private/pbs_manifest.bzl:3`                                  |
|  +60.0% |  +30.00ms |  0.7% → 0.8% |   50.0ms → 80.0ms | `_local_runtime_repo_impl`                         | `../output_base/external/rules_python+/python/private/local_runtime_repo.bzl:80 → 114`                     |
| +300.0% |  +30.00ms |  0.1% → 0.4% |   10.0ms → 40.0ms | `(anonymous)`                                      | `../output_base/external/rules_python+/python/config_settings/BUILD.bazel:1`                               |
|   +4.2% |  +30.00ms | 10.3% → 7.6% | 710.0ms → 740.0ms | `create_linking_context_from_compilation_outputs`  | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |
|   +4.2% |  +30.00ms | 10.3% → 7.6% | 710.0ms → 740.0ms | `_create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`                                           |

##### Standard library

|  Change |     Delta |             % |             Time | Function                      | Location                                                                  |
| ------: | --------: | ------------: | ---------------: | ----------------------------- | ------------------------------------------------------------------------- |
| +287.2% |   +3.590s | 18.2% → 49.4% |    1.25s → 4.84s | `_http_archive_impl`          | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`  |
| +283.3% | +170.00ms |   0.9% → 2.3% | 60.0ms → 230.0ms | `patch`                       | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143` |
|  +80.0% |  +40.00ms |   0.7% → 0.9% |  50.0ms → 90.0ms | `_download_patch`             | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73`  |
|     new |  +20.00ms |   0.0% → 0.2% |     0ms → 20.0ms | `_get_execution_requirements` | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:24`                  |
|     new |  +10.00ms |   0.0% → 0.1% |     0ms → 10.0ms | `dict_union`                  | `/virtual_builtins_bzl/common/util.bzl:17`                                |
|     new |  +10.00ms |   0.0% → 0.1% |     0ms → 10.0ms | `(anonymous)`                 | `/virtual_builtins_bzl/exports.bzl:1`                                     |
|     new |  +10.00ms |   0.0% → 0.1% |     0ms → 10.0ms | `_internal_exports`           | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:62`                  |

#### Improvements

Functions with the largest decrease in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time | Function                                     | Location                                                                                 |
| ------: | --------: | ------------: | ----------------: | -------------------------------------------- | ---------------------------------------------------------------------------------------- |
|  -13.5% | -360.00ms | 38.7% → 23.5% |     2.66s → 2.30s | `_cc_library_impl`                           | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`         |
|  -12.9% | -350.00ms | 39.4% → 24.1% |     2.71s → 2.36s | `proxy`                                      | `../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29` |
|  -16.7% | -190.00ms |  16.6% → 9.7% |   1.14s → 950.0ms | `_compile`                                   | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`                         |
|  -16.1% | -180.00ms |  16.3% → 9.6% |   1.12s → 940.0ms | `compile`                                    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`                    |
|  -32.6% | -140.00ms |   6.3% → 3.0% | 430.0ms → 290.0ms | `_resource_set`                              | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`         |
|  -21.7% | -130.00ms |   8.7% → 4.8% | 600.0ms → 470.0ms | `_create_cc_compile_actions`                 | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`                  |
|  -56.3% |  -90.00ms |   2.3% → 0.7% |  160.0ms → 70.0ms | `depset`                                     | `<unknown>`                                                                              |
|  -37.5% |  -90.00ms |   3.5% → 1.5% | 240.0ms → 150.0ms | `create_compilation_context`                 | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`                           |
|  -37.5% |  -90.00ms |   3.5% → 1.5% | 240.0ms → 150.0ms | `max`                                        | `<unknown>`                                                                              |
|  -70.0% |  -70.00ms |   1.5% → 0.3% |  100.0ms → 30.0ms | `py_toolchain_suite`                         | `../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:30`         |
|  -70.0% |  -70.00ms |   1.5% → 0.3% |  100.0ms → 30.0ms | `(anonymous)`                                | `../output_base/external/rules_python++python+pythons_hub/BUILD.bazel:1`                 |
|  -50.0% |  -70.00ms |   2.0% → 0.7% |  140.0ms → 70.0ms | `is_enabled`                                 | `<unknown>`                                                                              |
|  -77.8% |  -70.00ms |   1.3% → 0.2% |   90.0ms → 20.0ms | `combine_cc_toolchain_variables`             | `<unknown>`                                                                              |
|  -87.5% |  -70.00ms |   1.2% → 0.1% |   80.0ms → 10.0ms | `_get_linking_contexts_from_deps`            | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`                          |
|  -66.7% |  -60.00ms |   1.3% → 0.3% |   90.0ms → 30.0ms | `append`                                     | `<unknown>`                                                                              |
|  -15.8% |  -60.00ms |   5.5% → 3.3% | 380.0ms → 320.0ms | `_create_action_for_static_library`          | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`            |
|  -15.8% |  -60.00ms |   5.5% → 3.3% | 380.0ms → 320.0ms | `_create_no_pic_and_pic_static_libs_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545`            |
|  -85.7% |  -60.00ms |   1.0% → 0.1% |   70.0ms → 10.0ms | `cc_toolchain_variables`                     | `<unknown>`                                                                              |
| removed |  -50.00ms |   0.7% → 0.0% |      50.0ms → 0ms | `(anonymous)`                                | `../output_base/external/rules_rust+/rust/private/clippy.bzl:1`                          |
|  -41.7% |  -50.00ms |   1.7% → 0.7% |  120.0ms → 70.0ms | `glob`                                       | `<unknown>`                                                                              |

##### Native

|  Change |    Delta |           % |              Time | Function                         | Location    |
| ------: | -------: | ----------: | ----------------: | -------------------------------- | ----------- |
|  -56.3% | -90.00ms | 2.3% → 0.7% |  160.0ms → 70.0ms | `depset`                         | `<unknown>` |
|  -37.5% | -90.00ms | 3.5% → 1.5% | 240.0ms → 150.0ms | `max`                            | `<unknown>` |
|  -50.0% | -70.00ms | 2.0% → 0.7% |  140.0ms → 70.0ms | `is_enabled`                     | `<unknown>` |
|  -77.8% | -70.00ms | 1.3% → 0.2% |   90.0ms → 20.0ms | `combine_cc_toolchain_variables` | `<unknown>` |
|  -66.7% | -60.00ms | 1.3% → 0.3% |   90.0ms → 30.0ms | `append`                         | `<unknown>` |
|  -85.7% | -60.00ms | 1.0% → 0.1% |   70.0ms → 10.0ms | `cc_toolchain_variables`         | `<unknown>` |
|  -41.7% | -50.00ms | 1.7% → 0.7% |  120.0ms → 70.0ms | `glob`                           | `<unknown>` |
|  -50.0% | -50.00ms | 1.5% → 0.5% |  100.0ms → 50.0ms | `cc_library`                     | `<unknown>` |
|  -83.3% | -50.00ms | 0.9% → 0.1% |   60.0ms → 10.0ms | `alias`                          | `<unknown>` |
|  -44.4% | -40.00ms | 1.3% → 0.5% |   90.0ms → 50.0ms | `label`                          | `<unknown>` |
|  -66.7% | -40.00ms | 0.9% → 0.2% |   60.0ms → 20.0ms | `bool`                           | `<unknown>` |
| removed | -40.00ms | 0.6% → 0.0% |      40.0ms → 0ms | `write`                          | `<unknown>` |
|  -80.0% | -40.00ms | 0.7% → 0.1% |   50.0ms → 10.0ms | `get_artifact_name_for_category` | `<unknown>` |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `print`                          | `<unknown>` |
|  -30.0% | -30.00ms | 1.5% → 0.7% |  100.0ms → 70.0ms | `rule`                           | `<unknown>` |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `items`                          | `<unknown>` |
|  -23.1% | -30.00ms | 1.9% → 1.0% | 130.0ms → 100.0ms | `download`                       | `<unknown>` |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `create_header_info`             | `<unknown>` |
|  -75.0% | -30.00ms | 0.6% → 0.1% |   40.0ms → 10.0ms | `get_environment_variables`      | `<unknown>` |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `rpartition`                     | `<unknown>` |

##### Third-party

|  Change |     Delta |             % |              Time | Function                                     | Location                                                                                 |
| ------: | --------: | ------------: | ----------------: | -------------------------------------------- | ---------------------------------------------------------------------------------------- |
|  -13.5% | -360.00ms | 38.7% → 23.5% |     2.66s → 2.30s | `_cc_library_impl`                           | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`         |
|  -12.9% | -350.00ms | 39.4% → 24.1% |     2.71s → 2.36s | `proxy`                                      | `../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29` |
|  -16.7% | -190.00ms |  16.6% → 9.7% |   1.14s → 950.0ms | `_compile`                                   | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`                         |
|  -16.1% | -180.00ms |  16.3% → 9.6% |   1.12s → 940.0ms | `compile`                                    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`                    |
|  -32.6% | -140.00ms |   6.3% → 3.0% | 430.0ms → 290.0ms | `_resource_set`                              | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`         |
|  -21.7% | -130.00ms |   8.7% → 4.8% | 600.0ms → 470.0ms | `_create_cc_compile_actions`                 | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`                  |
|  -37.5% |  -90.00ms |   3.5% → 1.5% | 240.0ms → 150.0ms | `create_compilation_context`                 | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`                           |
|  -70.0% |  -70.00ms |   1.5% → 0.3% |  100.0ms → 30.0ms | `py_toolchain_suite`                         | `../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:30`         |
|  -70.0% |  -70.00ms |   1.5% → 0.3% |  100.0ms → 30.0ms | `(anonymous)`                                | `../output_base/external/rules_python++python+pythons_hub/BUILD.bazel:1`                 |
|  -87.5% |  -70.00ms |   1.2% → 0.1% |   80.0ms → 10.0ms | `_get_linking_contexts_from_deps`            | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`                          |
|  -15.8% |  -60.00ms |   5.5% → 3.3% | 380.0ms → 320.0ms | `_create_action_for_static_library`          | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`            |
|  -15.8% |  -60.00ms |   5.5% → 3.3% | 380.0ms → 320.0ms | `_create_no_pic_and_pic_static_libs_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545`            |
| removed |  -50.00ms |   0.7% → 0.0% |      50.0ms → 0ms | `(anonymous)`                                | `../output_base/external/rules_rust+/rust/private/clippy.bzl:1`                          |
|  -50.0% |  -50.00ms |   1.5% → 0.5% |  100.0ms → 50.0ms | `cc_library`                                 | `../output_base/external/rules_cc+/cc/cc_library.bzl:18`                                 |
|  -83.3% |  -50.00ms |   0.9% → 0.1% |   60.0ms → 10.0ms | `fetch_sdks_by_version`                      | `../output_base/external/rules_go+/go/private/sdk.bzl:573`                               |
|  -83.3% |  -50.00ms |   0.9% → 0.1% |   60.0ms → 10.0ms | `get_sdks_by_version_cached`                 | `../output_base/external/rules_go+/go/private/extensions.bzl:205`                        |
|  -83.3% |  -50.00ms |   0.9% → 0.1% |   60.0ms → 10.0ms | `_download_sdk`                              | `../output_base/external/rules_go+/go/private/extensions.bzl:439`                        |
|  -83.3% |  -50.00ms |   0.9% → 0.1% |   60.0ms → 10.0ms | `_go_sdk_impl`                               | `../output_base/external/rules_go+/go/private/extensions.bzl:153`                        |
|  -50.0% |  -50.00ms |   1.5% → 0.5% |  100.0ms → 50.0ms | `setup_common_compile_build_variables`       | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186`   |
|  -33.3% |  -50.00ms |   2.2% → 1.0% | 150.0ms → 100.0ms | `_merge_compilation_contexts`                | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`                           |

##### Standard library

|  Change |    Delta |           % |              Time | Function                               | Location                                                                                     |
| ------: | -------: | ----------: | ----------------: | -------------------------------------- | -------------------------------------------------------------------------------------------- |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `read_user_netrc`                      | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:497`                    |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `get_auth`                             | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:519`                    |
|  -75.0% | -30.00ms | 0.6% → 0.1% |   40.0ms → 10.0ms | `_get_environment_variables`           | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:33`                                     |
| removed | -20.00ms | 0.3% → 0.0% |      20.0ms → 0ms | `get_default_canonical_id`             | `../output_base/external/bazel_tools/tools/build_defs/repo/cache.bzl:39`                     |
|  -40.0% | -20.00ms | 0.7% → 0.3% |   50.0ms → 30.0ms | `_get_memory_inefficient_command_line` | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:30`                                     |
| removed | -20.00ms | 0.3% → 0.0% |      20.0ms → 0ms | `_action_is_enabled`                   | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:27`                                     |
|   -9.1% | -10.00ms | 1.6% → 1.0% | 110.0ms → 100.0ms | `(anonymous)`                          | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1`                       |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `(anonymous)`                          | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:1`                                      |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `(anonymous)`                          | `/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:1`                                  |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `_get_current_os_name`                 | `/virtual_builtins_bzl/common/python/py_internal.bzl:52`                                     |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `lambda`                               | `/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:337`                                |
|  -50.0% | -10.00ms | 0.3% → 0.1% |   20.0ms → 10.0ms | `_impl`                                | `/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:94`                                 |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `(anonymous)`                          | `../output_base/external/bazel_tools/tools/res/BUILD:1`                                      |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `_get_build_info_files`                | `../output_base/external/bazel_tools/tools/build_defs/build_info/bazel_cc_build_info.bzl:33` |
| removed | -10.00ms | 0.1% → 0.0% |      10.0ms → 0ms | `_impl`                                | `../output_base/external/bazel_tools/tools/build_defs/build_info/bazel_cc_build_info.bzl:46` |
|  -33.3% | -10.00ms | 0.4% → 0.2% |   30.0ms → 20.0ms | `_get_tool_for_action`                 | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:21`                                     |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `download_and_extract` (`<unknown>`)

|  Change |   Delta |      % |          Time | Caller               | Location                                                                 |
| ------: | ------: | -----: | ------------: | -------------------- | ------------------------------------------------------------------------ |
| +316.4% | +3.480s | 100.0% | 1.10s → 4.58s | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143`)

|  Change |     Delta |      % |             Time | Caller               | Location                                                                 |
| ------: | --------: | -----: | ---------------: | -------------------- | ------------------------------------------------------------------------ |
| +283.3% | +170.00ms | 100.0% | 60.0ms → 230.0ms | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `_create_dynamic_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`)

| Change |     Delta |      % |              Time | Caller                   | Location                                                                     |
| -----: | --------: | -----: | ----------------: | ------------------------ | ---------------------------------------------------------------------------- |
| +47.8% | +110.00ms | 100.0% | 230.0ms → 340.0ms | `create_cc_link_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44` |

##### `patch` (`<unknown>`)

| Change |     Delta |             % |          Time | Caller  | Location                                                                  |
| -----: | --------: | ------------: | ------------: | ------- | ------------------------------------------------------------------------- |
|    new | +110.00ms | 0.0% → 100.0% | 0ms → 110.0ms | `patch` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143` |

##### `create_cc_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`)

| Change |    Delta |      % |              Time | Caller                                            | Location                                                                                                   |
| -----: | -------: | -----: | ----------------: | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| +11.1% | +70.00ms | 100.0% | 630.0ms → 700.0ms | `create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |

##### `create_cc_compile_action` (`<unknown>`)

|  Change |    Delta |             % |             Time | Caller                          | Location                                                                |
| ------: | -------: | ------------: | ---------------: | ------------------------------- | ----------------------------------------------------------------------- |
| +150.0% | +90.00ms | 42.9% → 71.4% | 60.0ms → 150.0ms | `_create_compile_source_action` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506` |
|  -25.0% | -20.00ms | 57.1% → 28.6% |  80.0ms → 60.0ms | `_create_cc_compile_actions`    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071` |

##### `_compute_public_headers` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:52`)

|  Change |    Delta |      % |            Time | Caller                         | Location                                                                             |
| ------: | -------: | -----: | --------------: | ------------------------------ | ------------------------------------------------------------------------------------ |
| +350.0% | +70.00ms | 100.0% | 20.0ms → 90.0ms | `_init_cc_compilation_context` | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371` |

##### `parse_modules` (`../output_base/external/rules_python+/python/private/python.bzl:36`)

| Change |    Delta |      % |             Time | Caller         | Location                                                                    |
| -----: | -------: | -----: | ---------------: | -------------- | --------------------------------------------------------------------------- |
| +83.3% | +50.00ms | 100.0% | 60.0ms → 110.0ms | `_python_impl` | `../output_base/external/rules_python+/python/private/python.bzl:234 → 218` |

##### `configure_features` (`../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72`)

|  Change |    Delta |             % |            Time | Caller             | Location                                                                         |
| ------: | -------: | ------------: | --------------: | ------------------ | -------------------------------------------------------------------------------- |
| +166.7% | +50.00ms | 75.0% → 88.9% | 30.0ms → 80.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `_expand_make_variables_for_copts` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:850`)

| Change |    Delta |      % |             Time | Caller       | Location                                                        |
| -----: | -------: | -----: | ---------------: | ------------ | --------------------------------------------------------------- |
| +71.4% | +50.00ms | 100.0% | 70.0ms → 120.0ms | `_get_copts` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:867` |

##### `parse_runtime_manifest` (`../output_base/external/rules_python+/python/private/pbs_manifest.bzl:115`)

| Change |    Delta |             % |         Time | Caller        | Location                                                      |
| -----: | -------: | ------------: | -----------: | ------------- | ------------------------------------------------------------- |
|    new | +50.00ms | 0.0% → 100.0% | 0ms → 50.0ms | `(anonymous)` | `../output_base/external/rules_python+/python/versions.bzl:1` |

##### `_populate_from_pbs_manifest` (`../output_base/external/rules_python+/python/private/python.bzl:757`)

| Change |    Delta |             % |         Time | Caller                  | Location                                                              |
| -----: | -------: | ------------: | -----------: | ----------------------- | --------------------------------------------------------------------- |
|    new | +50.00ms | 0.0% → 100.0% | 0ms → 50.0ms | `_get_toolchain_config` | `../output_base/external/rules_python+/python/private/python.bzl:835` |

##### `use_repo` (`<unknown>`)

|  Change |    Delta |             % |         Time | Caller        | Location                                                                 |
| ------: | -------: | ------------: | -----------: | ------------- | ------------------------------------------------------------------------ |
|     new | +20.00ms |  0.0% → 40.0% | 0ms → 20.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_java/5.1.0/MODULE.bazel:1`        |
| removed | -10.00ms | 100.0% → 0.0% | 10.0ms → 0ms | `(anonymous)` | `./MODULE.bazel:1`                                                       |
|     new | +10.00ms |  0.0% → 20.0% | 0ms → 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_java/8.6.1/MODULE.bazel:1`        |
|     new | +10.00ms |  0.0% → 20.0% | 0ms → 10.0ms | `(anonymous)` | `@@rules_fuzzing+//:MODULE.bazel:1`                                      |
|     new | +10.00ms |  0.0% → 20.0% | 0ms → 10.0ms | `(anonymous)` | `https://bcr.bazel.build/modules/rules_foreign_cc/0.10.1/MODULE.bazel:1` |

##### `_get_toolchain_config` (`../output_base/external/rules_python+/python/private/python.bzl:835`)

| Change |    Delta |      % |             Time | Caller          | Location                                                                  |
| -----: | -------: | -----: | ---------------: | --------------- | ------------------------------------------------------------------------- |
| +66.7% | +40.00ms | 100.0% | 60.0ms → 100.0ms | `parse_modules` | `../output_base/external/rules_python+/python/private/python.bzl:34 → 36` |

##### `_download_patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73`)

| Change |    Delta |      % |            Time | Caller  | Location                                                                  |
| -----: | -------: | -----: | --------------: | ------- | ------------------------------------------------------------------------- |
| +80.0% | +40.00ms | 100.0% | 50.0ms → 90.0ms | `patch` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143` |

##### `execute` (`<unknown>`)

|  Change |    Delta |             % |            Time | Caller                         | Location                                                                           |
| ------: | -------: | ------------: | --------------: | ------------------------------ | ---------------------------------------------------------------------------------- |
| +200.0% | +40.00ms | 50.0% → 75.0% | 20.0ms → 60.0ms | `_execute_internal`            | `../output_base/external/rules_python+/python/private/repo_utils.bzl:96 → 115`     |
| removed | -20.00ms |  50.0% → 0.0% |    20.0ms → 0ms | `_get_cxx_include_directories` | `../output_base/external/rules_cc+/cc/private/toolchain/unix_cc_configure.bzl:113` |
|     new | +10.00ms |  0.0% → 12.5% |    0ms → 10.0ms | `_is_clang`                    | `../output_base/external/rules_cc+/cc/private/toolchain/unix_cc_configure.bzl:272` |
|     new | +10.00ms |  0.0% → 12.5% |    0ms → 10.0ms | `_is_linker_option_supported`  | `../output_base/external/rules_cc+/cc/private/toolchain/unix_cc_configure.bzl:156` |

##### `values` (`<unknown>`)

| Change |    Delta |            % |         Time | Caller          | Location                                                                   |
| -----: | -------: | -----------: | -----------: | --------------- | -------------------------------------------------------------------------- |
|    new | +20.00ms | 0.0% → 50.0% | 0ms → 20.0ms | `link_action`   | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25` |
|    new | +10.00ms | 0.0% → 25.0% | 0ms → 10.0ms | `parse_modules` | `../output_base/external/rules_python+/python/private/python.bzl:36`       |
|    new | +10.00ms | 0.0% → 25.0% | 0ms → 10.0ms | `_impl`         | `/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:94`               |

##### `join` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller                        | Location                                                               |
| ------: | -------: | -----------: | -----------: | ----------------------------- | ---------------------------------------------------------------------- |
| removed | -10.00ms | 50.0% → 0.0% | 10.0ms → 0ms | `dedent`                      | `../output_base/external/rules_rust+/rust/private/utils.bzl:425`       |
|     new | +10.00ms | 0.0% → 20.0% | 0ms → 10.0ms | `(anonymous)`                 | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1` |
|     new | +10.00ms | 0.0% → 20.0% | 0ms → 10.0ms | `_expand`                     | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:624`        |
|     new | +10.00ms | 0.0% → 20.0% | 0ms → 10.0ms | `_tokenize`                   | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`        |
|     new | +10.00ms | 0.0% → 20.0% | 0ms → 10.0ms | `_get_cc_flags_make_variable` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:783`        |

##### `dynamic_library_soname` (`<unknown>`)

|  Change |    Delta |      % |            Time | Caller        | Location                                                                   |
| ------: | -------: | -----: | --------------: | ------------- | -------------------------------------------------------------------------- |
| +300.0% | +30.00ms | 100.0% | 10.0ms → 40.0ms | `link_action` | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25` |

##### `toolchain_type` (`<unknown>`)

| Change |    Delta |            % |         Time | Caller                 | Location                                                                     |
| -----: | -------: | -----------: | -----------: | ---------------------- | ---------------------------------------------------------------------------- |
|    new | +10.00ms | 0.0% → 33.3% | 0ms → 10.0ms | `(anonymous)`          | `../output_base/external/rules_rust+/rust/private/rust.bzl:1`                |
|    new | +10.00ms | 0.0% → 33.3% | 0ms → 10.0ms | `_ToolchainType_build` | `../output_base/external/rules_python+/python/private/rule_builders.bzl:251` |
|    new | +10.00ms | 0.0% → 33.3% | 0ms → 10.0ms | `(anonymous)`          | `../output_base/external/rules_shell+/shell/BUILD:1`                         |

##### `tag_class` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller        | Location                                                               |
| -----: | -------: | ------------: | -----------: | ------------- | ---------------------------------------------------------------------- |
|    new | +30.00ms | 0.0% → 100.0% | 0ms → 30.0ms | `(anonymous)` | `../output_base/external/rules_python+/python/extensions/config.bzl:1` |

##### `decode` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller        | Location                                                      |
| -----: | -------: | ------------: | -----------: | ------------- | ------------------------------------------------------------- |
|    new | +30.00ms | 0.0% → 100.0% | 0ms → 30.0ms | `(anonymous)` | `../output_base/external/toml.bzl+/toml/private/decode.bzl:1` |

##### `startswith` (`<unknown>`)

| Change |    Delta |            % |         Time | Caller         | Location                                                  |
| -----: | -------: | -----------: | -----------: | -------------- | --------------------------------------------------------- |
|    new | +20.00ms | 0.0% → 66.7% | 0ms → 20.0ms | `_is_absolute` | `../output_base/external/bazel_skylib+/lib/paths.bzl:59`  |
|    new | +10.00ms | 0.0% → 33.3% | 0ms → 10.0ms | `_normalize`   | `../output_base/external/bazel_skylib+/lib/paths.bzl:100` |

##### `call` (`<unknown>`)

|  Change |    Delta |      % |            Time | Caller        | Location           |
| ------: | -------: | -----: | --------------: | ------------- | ------------------ |
| +200.0% | +20.00ms | 100.0% | 10.0ms → 30.0ms | `(anonymous)` | `./MODULE.bazel:1` |

##### `configure_features` (`<unknown>`)

|  Change |    Delta |      % |            Time | Caller               | Location                                                                                  |
| ------: | -------: | -----: | --------------: | -------------------- | ----------------------------------------------------------------------------------------- |
| +200.0% | +20.00ms | 100.0% | 10.0ms → 30.0ms | `configure_features` | `../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72` |

##### `per_file_copts` (`<unknown>`)

|  Change |    Delta |      % |            Time | Caller      | Location                                                                               |
| ------: | -------: | -----: | --------------: | ----------- | -------------------------------------------------------------------------------------- |
| +200.0% | +20.00ms | 100.0% | 10.0ms → 30.0ms | `get_copts` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365` |

##### `freeze` (`<unknown>`)

|  Change |    Delta |             % |            Time | Caller                                | Location                                                                              |
| ------: | -------: | ------------: | --------------: | ------------------------------------- | ------------------------------------------------------------------------------------- |
| +200.0% | +20.00ms | 50.0% → 75.0% | 10.0ms → 30.0ms | `create_compilation_outputs_internal` | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_outputs.bzl:46`  |
| removed | -10.00ms |  50.0% → 0.0% |    10.0ms → 0ms | `merge_lto_compilation_contexts`      | `../output_base/external/rules_cc+/cc/private/compile/lto_compilation_context.bzl:64` |
|     new | +10.00ms |  0.0% → 25.0% |    0ms → 10.0ms | `create_linker_input`                 | `../output_base/external/rules_cc+/cc/private/link/create_linker_input.bzl:31`        |

##### `compilation_mode` (`<unknown>`)

|  Change |    Delta |              % |            Time | Caller                 | Location                                                                         |
| ------: | -------: | -------------: | --------------: | ---------------------- | -------------------------------------------------------------------------------- |
| +100.0% | +10.00ms | 100.0% → 66.7% | 10.0ms → 20.0ms | `use_pic_for_binaries` | `../output_base/external/rules_cc+/cc/common/cc_helper_internal.bzl:415`         |
|     new | +10.00ms |   0.0% → 33.3% |    0ms → 10.0ms | `_create_action`       | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |

##### `declare_shareable_artifact` (`<unknown>`)

|  Change |    Delta |      % |            Time | Caller                    | Location                                                                            |
| ------: | -------: | -----: | --------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| +200.0% | +20.00ms | 100.0% | 10.0ms → 30.0ms | `_compute_public_headers` | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:52` |

##### `split` (`<unknown>`)

| Change |    Delta |            % |         Time | Caller                   | Location                                                                    |
| -----: | -------: | -----------: | -----------: | ------------------------ | --------------------------------------------------------------------------- |
|    new | +10.00ms | 0.0% → 50.0% | 0ms → 10.0ms | `parse_runtime_manifest` | `../output_base/external/rules_python+/python/private/pbs_manifest.bzl:115` |
|    new | +10.00ms | 0.0% → 50.0% | 0ms → 10.0ms | `_normalize`             | `../output_base/external/bazel_skylib+/lib/paths.bzl:100`                   |

##### `read` (`<unknown>`)

| Change |    Delta |             % |         Time | Caller                        | Location                                                              |
| -----: | -------: | ------------: | -----------: | ----------------------------- | --------------------------------------------------------------------- |
|    new | +20.00ms | 0.0% → 100.0% | 0ms → 20.0ms | `_populate_from_pbs_manifest` | `../output_base/external/rules_python+/python/private/python.bzl:757` |

##### `_execute_internal` (`../output_base/external/rules_python+/python/private/repo_utils.bzl:115`)

|  Change |    Delta |      % |            Time | Caller               | Location                                                                        |
| ------: | -------: | -----: | --------------: | -------------------- | ------------------------------------------------------------------------------- |
| +200.0% | +40.00ms | 100.0% | 20.0ms → 60.0ms | `_execute_unchecked` | `../output_base/external/rules_python+/python/private/repo_utils.bzl:201 → 220` |

##### `_execute_unchecked` (`../output_base/external/rules_python+/python/private/repo_utils.bzl:220`)

|  Change |    Delta |      % |            Time | Caller                     | Location                                                                               |
| ------: | -------: | -----: | --------------: | -------------------------- | -------------------------------------------------------------------------------------- |
| +200.0% | +40.00ms | 100.0% | 20.0ms → 60.0ms | `_local_runtime_repo_impl` | `../output_base/external/rules_python+/python/private/local_runtime_repo.bzl:80 → 114` |

##### `_tokenize` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`)

| Change |    Delta |      % |            Time | Caller                             | Location                                                        |
| -----: | -------: | -----: | --------------: | ---------------------------------- | --------------------------------------------------------------- |
| +80.0% | +40.00ms | 100.0% | 50.0ms → 90.0ms | `_expand_make_variables_for_copts` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:850` |

##### `parse_filename` (`../output_base/external/rules_python+/python/private/pbs_manifest.bzl:3`)

| Change |    Delta |             % |         Time | Caller                   | Location                                                                    |
| -----: | -------: | ------------: | -----------: | ------------------------ | --------------------------------------------------------------------------- |
|    new | +40.00ms | 0.0% → 100.0% | 0ms → 40.0ms | `parse_runtime_manifest` | `../output_base/external/rules_python+/python/private/pbs_manifest.bzl:115` |

##### `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`)

| Change |    Delta |      % |              Time | Caller                                             | Location                                                         |
| -----: | -------: | -----: | ----------------: | -------------------------------------------------- | ---------------------------------------------------------------- |
|  +4.2% | +30.00ms | 100.0% | 710.0ms → 740.0ms | `_create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:347` |

##### `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`)

| Change |    Delta |      % |              Time | Caller             | Location                                                                         |
| -----: | -------: | -----: | ----------------: | ------------------ | -------------------------------------------------------------------------------- |
|  +4.2% | +30.00ms | 100.0% | 710.0ms → 740.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `_get_execution_requirements` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:24`)

| Change |    Delta |             % |         Time | Caller           | Location                                                                         |
| -----: | -------: | ------------: | -----------: | ---------------- | -------------------------------------------------------------------------------- |
|    new | +20.00ms | 0.0% → 100.0% | 0ms → 20.0ms | `_create_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |

##### `dict_union` (`/virtual_builtins_bzl/common/util.bzl:17`)

| Change |    Delta |             % |         Time | Caller        | Location                              |
| -----: | -------: | ------------: | -----------: | ------------- | ------------------------------------- |
|    new | +10.00ms | 0.0% → 100.0% | 0ms → 10.0ms | `(anonymous)` | `/virtual_builtins_bzl/exports.bzl:1` |

##### `_internal_exports` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:62`)

| Change |    Delta |             % |         Time | Caller        | Location                                                         |
| -----: | -------: | ------------: | -----------: | ------------- | ---------------------------------------------------------------- |
|    new | +10.00ms | 0.0% → 100.0% | 0ms → 10.0ms | `(anonymous)` | `../output_base/external/rules_cc+/cc/private/cc_internal.bzl:1` |

##### `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`)

| Change |     Delta |      % |          Time | Caller  | Location                                                                                 |
| -----: | --------: | -----: | ------------: | ------- | ---------------------------------------------------------------------------------------- |
| -13.5% | -360.00ms | 100.0% | 2.66s → 2.30s | `proxy` | `../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29` |

##### `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`)

| Change |     Delta |              % |            Time | Caller             | Location                                                                         |
| -----: | --------: | -------------: | --------------: | ------------------ | -------------------------------------------------------------------------------- |
| -17.5% | -200.00ms | 100.0% → 98.9% | 1.14s → 940.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |
|    new |  +10.00ms |    0.0% → 1.1% |    0ms → 10.0ms | `cc_binary_impl`   | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_binary_impl.bzl:439` |

##### `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`)

| Change |     Delta |      % |            Time | Caller     | Location                                                         |
| -----: | --------: | -----: | --------------: | ---------- | ---------------------------------------------------------------- |
| -16.1% | -180.00ms | 100.0% | 1.12s → 940.0ms | `_compile` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:440` |

##### `_create_cc_compile_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`)

| Change |     Delta |      % |              Time | Caller    | Location                                                              |
| -----: | --------: | -----: | ----------------: | --------- | --------------------------------------------------------------------- |
| -21.7% | -130.00ms | 100.0% | 600.0ms → 470.0ms | `compile` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96` |

##### `depset` (`<unknown>`)

|  Change |    Delta |             % |            Time | Caller                        | Location                                                                        |
| ------: | -------: | ------------: | --------------: | ----------------------------- | ------------------------------------------------------------------------------- |
| removed | -40.00ms |  25.0% → 0.0% |    40.0ms → 0ms | `_flat_depset`                | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:396`                  |
|  -66.7% | -20.00ms | 18.8% → 14.3% | 30.0ms → 10.0ms | `_merge_compilation_contexts` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`                  |
| removed | -10.00ms |   6.3% → 0.0% |    10.0ms → 0ms | `merge_linking_contexts`      | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:197`                  |
| removed | -10.00ms |   6.3% → 0.0% |    10.0ms → 0ms | `_merge_output_groups`        | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:121`                 |
| +100.0% | +10.00ms |  6.3% → 28.6% | 10.0ms → 20.0ms | `finalize_link_action`        | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25` |

##### `create_compilation_context` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`)

| Change |    Delta |      % |              Time | Caller                         | Location                                                                             |
| -----: | -------: | -----: | ----------------: | ------------------------------ | ------------------------------------------------------------------------------------ |
| -37.5% | -90.00ms | 100.0% | 240.0ms → 150.0ms | `_init_cc_compilation_context` | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371` |

##### `max` (`<unknown>`)

| Change |    Delta |      % |              Time | Caller          | Location                                                                         |
| -----: | -------: | -----: | ----------------: | --------------- | -------------------------------------------------------------------------------- |
| -37.5% | -90.00ms | 100.0% | 240.0ms → 150.0ms | `_resource_set` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462` |

##### `py_toolchain_suite` (`../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:30`)

| Change |    Delta |      % |             Time | Caller        | Location                                                                 |
| -----: | -------: | -----: | ---------------: | ------------- | ------------------------------------------------------------------------ |
| -70.0% | -70.00ms | 100.0% | 100.0ms → 30.0ms | `(anonymous)` | `../output_base/external/rules_python++python+pythons_hub/BUILD.bazel:1` |

##### `is_enabled` (`<unknown>`)

|  Change |    Delta |            % |            Time | Caller                           | Location                                                                               |
| ------: | -------: | -----------: | --------------: | -------------------------------- | -------------------------------------------------------------------------------------- |
| removed | -30.00ms | 21.4% → 0.0% |    30.0ms → 0ms | `_is_enabled`                    | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:161`                       |
|     new | +20.00ms | 0.0% → 28.6% |    0ms → 20.0ms | `_create_dynamic_link_actions`   | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`          |
| removed | -10.00ms |  7.1% → 0.0% |    10.0ms → 0ms | `_should_provide_header_modules` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:492`                 |
| removed | -10.00ms |  7.1% → 0.0% |    10.0ms → 0ms | `_setup_fdo_build_variables`     | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:428` |
|  -50.0% | -10.00ms |        14.3% | 20.0ms → 10.0ms | `compile`                        | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`                  |

##### `combine_cc_toolchain_variables` (`<unknown>`)

|  Change |    Delta |             % |            Time | Caller                                 | Location                                                                               |
| ------: | -------: | ------------: | --------------: | -------------------------------------- | -------------------------------------------------------------------------------------- |
|  -85.7% | -60.00ms | 77.8% → 50.0% | 70.0ms → 10.0ms | `setup_common_compile_build_variables` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186` |
| removed | -20.00ms |  22.2% → 0.0% |    20.0ms → 0ms | `_create_compile_source_action`        | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`                |
|     new | +10.00ms |  0.0% → 50.0% |    0ms → 10.0ms | `setup_common_lto_variables`           | `../output_base/external/rules_cc+/cc/private/link/lto_backends.bzl:260`               |

##### `_get_linking_contexts_from_deps` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`)

| Change |    Delta |      % |            Time | Caller             | Location                                                                         |
| -----: | -------: | -----: | --------------: | ------------------ | -------------------------------------------------------------------------------- |
| -87.5% | -70.00ms | 100.0% | 80.0ms → 10.0ms | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |

##### `append` (`<unknown>`)

|  Change |    Delta |             % |            Time | Caller                            | Location                                                              |
| ------: | -------: | ------------: | --------------: | --------------------------------- | --------------------------------------------------------------------- |
| removed | -50.00ms |  55.6% → 0.0% |    50.0ms → 0ms | `_get_linking_contexts_from_deps` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`       |
| +100.0% | +10.00ms | 11.1% → 66.7% | 10.0ms → 20.0ms | `_open_context`                   | `../output_base/external/rules_python+/python/private/version.bzl:55` |
| removed | -10.00ms |  11.1% → 0.0% |    10.0ms → 0ms | `bzl_library`                     | `../output_base/external/bazel_lib+/bzl_library.bzl:47`               |
| removed | -10.00ms |  11.1% → 0.0% |    10.0ms → 0ms | `_normalize`                      | `../output_base/external/bazel_skylib+/lib/paths.bzl:100`             |

##### `_create_action_for_static_library` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`)

| Change |    Delta |      % |              Time | Caller                                       | Location                                                                      |
| -----: | -------: | -----: | ----------------: | -------------------------------------------- | ----------------------------------------------------------------------------- |
| -15.8% | -60.00ms | 100.0% | 380.0ms → 320.0ms | `_create_no_pic_and_pic_static_libs_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545` |

##### `_create_no_pic_and_pic_static_libs_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545`)

| Change |    Delta |      % |              Time | Caller                   | Location                                                                     |
| -----: | -------: | -----: | ----------------: | ------------------------ | ---------------------------------------------------------------------------- |
| -15.8% | -60.00ms | 100.0% | 380.0ms → 320.0ms | `create_cc_link_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44` |

##### `cc_toolchain_variables` (`<unknown>`)

|  Change |    Delta |              % |            Time | Caller                                           | Location                                                                               |
| ------: | -------: | -------------: | --------------: | ------------------------------------------------ | -------------------------------------------------------------------------------------- |
| removed | -30.00ms |   42.9% → 0.0% |    30.0ms → 0ms | `get_specific_compile_build_variables`           | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:264` |
| removed | -20.00ms |   28.6% → 0.0% |    20.0ms → 0ms | `_setup_common_compile_build_variables_internal` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:209` |
|  -50.0% | -10.00ms | 28.6% → 100.0% | 20.0ms → 10.0ms | `_create_action`                                 | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298`       |

##### `glob` (`<unknown>`)

|  Change |    Delta |             % |            Time | Caller        | Location                                                              |
| ------: | -------: | ------------: | --------------: | ------------- | --------------------------------------------------------------------- |
| removed | -20.00ms |  16.7% → 0.0% |    20.0ms → 0ms | `(anonymous)` | `../output_base/external/rules_kotlin+/kotlin/internal/BUILD.bazel:1` |
|  -50.0% | -10.00ms | 16.7% → 14.3% | 20.0ms → 10.0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/settings/BUILD.bazel:1`     |
| removed | -10.00ms |   8.3% → 0.0% |    10.0ms → 0ms | `(anonymous)` | `../output_base/external/platforms/host/BUILD:1`                      |
| removed | -10.00ms |   8.3% → 0.0% |    10.0ms → 0ms | `(anonymous)` | `../output_base/external/bazel_tools/tools/res/BUILD:1`               |
| removed | -10.00ms |   8.3% → 0.0% |    10.0ms → 0ms | `(anonymous)` | `../output_base/external/rules_python+/python/BUILD.bazel:1`          |

##### `cc_library` (`<unknown>`)

| Change |    Delta |      % |             Time | Caller       | Location                                                 |
| -----: | -------: | -----: | ---------------: | ------------ | -------------------------------------------------------- |
| -50.0% | -50.00ms | 100.0% | 100.0ms → 50.0ms | `cc_library` | `../output_base/external/rules_cc+/cc/cc_library.bzl:18` |

##### `alias` (`<unknown>`)

|  Change |    Delta |              % |            Time | Caller                     | Location                                                                                                       |
| ------: | -------: | -------------: | --------------: | -------------------------- | -------------------------------------------------------------------------------------------------------------- |
| removed | -20.00ms |   33.3% → 0.0% |    20.0ms → 0ms | `_config_setting_or_group` | `../output_base/external/bazel_skylib+/lib/selects.bzl:145`                                                    |
|  -50.0% | -10.00ms | 33.3% → 100.0% | 20.0ms → 10.0ms | `(anonymous)`              | `./BUILD.bazel:1`                                                                                              |
| removed | -10.00ms |   16.7% → 0.0% |    10.0ms → 0ms | `(anonymous)`              | `../output_base/external/rules_java+/toolchains/BUILD:1`                                                       |
| removed | -10.00ms |   16.7% → 0.0% |    10.0ms → 0ms | `(anonymous)`              | `../output_base/external/rules_java++toolchains+remotejdk11_linux_aarch64_toolchain_config_repo/BUILD.bazel:1` |

##### `label` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller            | Location                                                                            |
| ------: | -------: | -----------: | -----------: | ----------------- | ----------------------------------------------------------------------------------- |
| removed | -20.00ms | 22.2% → 0.0% | 20.0ms → 0ms | `(anonymous)`     | `../output_base/external/rules_python+/python/private/py_interpreter_program.bzl:1` |
| removed | -20.00ms | 22.2% → 0.0% | 20.0ms → 0ms | `(anonymous)`     | `../output_base/external/rules_rust+/rust/toolchain.bzl:1`                          |
|     new | +20.00ms | 0.0% → 40.0% | 0ms → 20.0ms | `(anonymous)`     | `../output_base/external/rules_rust+/rust/private/rust.bzl:1`                       |
| removed | -10.00ms | 11.1% → 0.0% | 10.0ms → 0ms | `_get_def_parser` | `../output_base/external/rules_cc+/cc/common/semantics.bzl:61`                      |
| removed | -10.00ms | 11.1% → 0.0% | 10.0ms → 0ms | `(anonymous)`     | `../output_base/external/rules_cc+/cc/toolchains/impl/toolchain_config.bzl:1`       |

##### `bool` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller                  | Location                                                                   |
| ------: | -------: | -----------: | -----------: | ----------------------- | -------------------------------------------------------------------------- |
| removed | -40.00ms | 66.7% → 0.0% | 40.0ms → 0ms | `link_action`           | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25` |
| removed | -20.00ms | 33.3% → 0.0% | 20.0ms → 0ms | `(anonymous)`           | `../output_base/external/rules_python+/python/private/python.bzl:1`        |
|     new | +10.00ms | 0.0% → 50.0% | 0ms → 10.0ms | `_config_setting_group` | `../output_base/external/bazel_skylib+/lib/selects.bzl:79`                 |
|     new | +10.00ms | 0.0% → 50.0% | 0ms → 10.0ms | `(anonymous)`           | `../output_base/external/rules_java+/java/common/rules/java_binary.bzl:1`  |

##### `write` (`<unknown>`)

|  Change |    Delta |             % |         Time | Caller                   | Location                                                                 |
| ------: | -------: | ------------: | -----------: | ------------------------ | ------------------------------------------------------------------------ |
| removed | -40.00ms | 100.0% → 0.0% | 40.0ms → 0ms | `_package_metadata_impl` | `../output_base/external/package_metadata+/rules/package_metadata.bzl:8` |

##### `get_artifact_name_for_category` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller                          | Location                                                                |
| ------: | -------: | -----------: | -----------: | ------------------------------- | ----------------------------------------------------------------------- |
| removed | -30.00ms | 60.0% → 0.0% | 30.0ms → 0ms | `_create_compile_source_action` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506` |
| removed | -10.00ms | 20.0% → 0.0% | 10.0ms → 0ms | `_create_cc_compile_actions`    | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071` |

##### `print` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller        | Location                                                                 |
| ------: | -------: | -----------: | -----------: | ------------- | ------------------------------------------------------------------------ |
| removed | -20.00ms | 66.7% → 0.0% | 20.0ms → 0ms | `(anonymous)` | `https://bcr.bazel.build/modules/gazelle/0.27.0/MODULE.bazel:1`          |
| removed | -10.00ms | 33.3% → 0.0% | 10.0ms → 0ms | `_log`        | `../output_base/external/rules_python+/python/private/repo_utils.bzl:73` |

##### `rule` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller        | Location                                                                      |
| ------: | -------: | -----------: | -----------: | ------------- | ----------------------------------------------------------------------------- |
| removed | -20.00ms | 20.0% → 0.0% | 20.0ms → 0ms | `(anonymous)` | `../output_base/external/rules_rust+/rust/private/rust.bzl:1`                 |
| removed | -20.00ms | 20.0% → 0.0% | 20.0ms → 0ms | `_Rule_build` | `../output_base/external/rules_python+/python/private/rule_builders.bzl:536`  |
|     new | +20.00ms | 0.0% → 28.6% | 0ms → 20.0ms | `(anonymous)` | `../output_base/external/rules_cc+/cc/private/rules_impl/objc_import.bzl:1`   |
| removed | -10.00ms | 10.0% → 0.0% | 10.0ms → 0ms | `(anonymous)` | `../output_base/external/rules_cc+/cc/toolchains/impl/toolchain_config.bzl:1` |
| removed | -10.00ms | 10.0% → 0.0% | 10.0ms → 0ms | `(anonymous)` | `../output_base/external/rules_python+/python/current_py_toolchain.bzl:1`     |

##### `items` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller         | Location                                                                     |
| ------: | -------: | -----------: | -----------: | -------------- | ---------------------------------------------------------------------------- |
| removed | -20.00ms | 66.7% → 0.0% | 20.0ms → 0ms | `_map_to_list` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:930`              |
| removed | -10.00ms | 33.3% → 0.0% | 10.0ms → 0ms | `_Rule_new`    | `../output_base/external/rules_python+/python/private/rule_builders.bzl:491` |

##### `download` (`<unknown>`)

|  Change |    Delta |             % |            Time | Caller                        | Location                                                                 |
| ------: | -------: | ------------: | --------------: | ----------------------------- | ------------------------------------------------------------------------ |
|  -83.3% | -50.00ms | 46.2% → 10.0% | 60.0ms → 10.0ms | `fetch_sdks_by_version`       | `../output_base/external/rules_go+/go/private/sdk.bzl:573`               |
|  +80.0% | +40.00ms | 38.5% → 90.0% | 50.0ms → 90.0ms | `_download_patch`             | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73` |
| removed | -20.00ms |  15.4% → 0.0% |    20.0ms → 0ms | `_buf_download_releases_impl` | `../output_base/external/rules_buf+/buf/internal/toolchain.bzl:99`       |

##### `create_header_info` (`<unknown>`)

|  Change |    Delta |             % |         Time | Caller                       | Location                                                       |
| ------: | -------: | ------------: | -----------: | ---------------------------- | -------------------------------------------------------------- |
| removed | -30.00ms | 100.0% → 0.0% | 30.0ms → 0ms | `create_compilation_context` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276` |

##### `get_environment_variables` (`<unknown>`)

| Change |    Delta |      % |            Time | Caller                       | Location                                                 |
| -----: | -------: | -----: | --------------: | ---------------------------- | -------------------------------------------------------- |
| -75.0% | -30.00ms | 100.0% | 40.0ms → 10.0ms | `_get_environment_variables` | `/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:33` |

##### `rpartition` (`<unknown>`)

|  Change |    Delta |            % |         Time | Caller      | Location                                                 |
| ------: | -------: | -----------: | -----------: | ----------- | -------------------------------------------------------- |
| removed | -20.00ms | 66.7% → 0.0% | 20.0ms → 0ms | `_basename` | `../output_base/external/bazel_skylib+/lib/paths.bzl:22` |
| removed | -10.00ms | 33.3% → 0.0% | 10.0ms → 0ms | `_dirname`  | `../output_base/external/bazel_skylib+/lib/paths.bzl:38` |

##### `cc_library` (`../output_base/external/rules_cc+/cc/cc_library.bzl:18`)

|  Change |    Delta |             % |            Time | Caller                 | Location                                                           |
| ------: | -------: | ------------: | --------------: | ---------------------- | ------------------------------------------------------------------ |
| removed | -20.00ms |  20.0% → 0.0% |    20.0ms → 0ms | `(anonymous)`          | `../output_base/external/abseil-cpp+/absl/container/BUILD.bazel:1` |
| +100.0% | +10.00ms | 10.0% → 40.0% | 10.0ms → 20.0ms | `(anonymous)`          | `./BUILD.bazel:1`                                                  |
| removed | -10.00ms |  10.0% → 0.0% |    10.0ms → 0ms | `(anonymous)`          | `./src/google/protobuf/io/BUILD.bazel:1`                           |
| removed | -10.00ms |  10.0% → 0.0% |    10.0ms → 0ms | `bootstrap_cc_library` | `./upb_generator/bootstrap_compiler.bzl:55`                        |
| removed | -10.00ms |  10.0% → 0.0% |    10.0ms → 0ms | `(anonymous)`          | `./src/google/protobuf/compiler/csharp/BUILD.bazel:1`              |

##### `fetch_sdks_by_version` (`../output_base/external/rules_go+/go/private/sdk.bzl:573`)

| Change |    Delta |      % |            Time | Caller                       | Location                                                          |
| -----: | -------: | -----: | --------------: | ---------------------------- | ----------------------------------------------------------------- |
| -83.3% | -50.00ms | 100.0% | 60.0ms → 10.0ms | `get_sdks_by_version_cached` | `../output_base/external/rules_go+/go/private/extensions.bzl:205` |

##### `get_sdks_by_version_cached` (`../output_base/external/rules_go+/go/private/extensions.bzl:205`)

| Change |    Delta |      % |            Time | Caller          | Location                                                          |
| -----: | -------: | -----: | --------------: | --------------- | ----------------------------------------------------------------- |
| -83.3% | -50.00ms | 100.0% | 60.0ms → 10.0ms | `_download_sdk` | `../output_base/external/rules_go+/go/private/extensions.bzl:439` |

##### `_download_sdk` (`../output_base/external/rules_go+/go/private/extensions.bzl:439`)

| Change |    Delta |      % |            Time | Caller         | Location                                                          |
| -----: | -------: | -----: | --------------: | -------------- | ----------------------------------------------------------------- |
| -83.3% | -50.00ms | 100.0% | 60.0ms → 10.0ms | `_go_sdk_impl` | `../output_base/external/rules_go+/go/private/extensions.bzl:153` |

##### `setup_common_compile_build_variables` (`../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186`)

| Change |    Delta |      % |             Time | Caller    | Location                                                              |
| -----: | -------: | -----: | ---------------: | --------- | --------------------------------------------------------------------- |
| -50.0% | -50.00ms | 100.0% | 100.0ms → 50.0ms | `compile` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96` |

##### `_merge_compilation_contexts` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`)

| Change |    Delta |      % |              Time | Caller                       | Location                                                       |
| -----: | -------: | -----: | ----------------: | ---------------------------- | -------------------------------------------------------------- |
| -33.3% | -50.00ms | 100.0% | 150.0ms → 100.0ms | `create_compilation_context` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:276` |

##### `read_user_netrc` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:497`)

|  Change |    Delta |             % |         Time | Caller     | Location                                                                  |
| ------: | -------: | ------------: | -----------: | ---------- | ------------------------------------------------------------------------- |
| removed | -30.00ms | 100.0% → 0.0% | 30.0ms → 0ms | `get_auth` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:519` |

##### `get_auth` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:519`)

|  Change |    Delta |             % |         Time | Caller               | Location                                                                 |
| ------: | -------: | ------------: | -----------: | -------------------- | ------------------------------------------------------------------------ |
| removed | -30.00ms | 100.0% → 0.0% | 30.0ms → 0ms | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `_get_environment_variables` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:33`)

| Change |    Delta |      % |            Time | Caller           | Location                                                                         |
| -----: | -------: | -----: | --------------: | ---------------- | -------------------------------------------------------------------------------- |
| -75.0% | -30.00ms | 100.0% | 40.0ms → 10.0ms | `_create_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:298` |

##### `get_default_canonical_id` (`../output_base/external/bazel_tools/tools/build_defs/repo/cache.bzl:39`)

|  Change |    Delta |             % |         Time | Caller               | Location                                                                 |
| ------: | -------: | ------------: | -----------: | -------------------- | ------------------------------------------------------------------------ |
| removed | -20.00ms | 100.0% → 0.0% | 20.0ms → 0ms | `_http_archive_impl` | `../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194` |

##### `_get_memory_inefficient_command_line` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:30`)

| Change |    Delta |      % |            Time | Caller                                 | Location                                                         |
| -----: | -------: | -----: | --------------: | -------------------------------------- | ---------------------------------------------------------------- |
| -40.0% | -20.00ms | 100.0% | 50.0ms → 30.0ms | `_get_memory_inefficient_command_line` | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:167` |

##### `_action_is_enabled` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:27`)

|  Change |    Delta |             % |         Time | Caller        | Location                                                                   |
| ------: | -------: | ------------: | -----------: | ------------- | -------------------------------------------------------------------------- |
| removed | -20.00ms | 100.0% → 0.0% | 20.0ms → 0ms | `link_action` | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25` |

##### `_get_current_os_name` (`/virtual_builtins_bzl/common/python/py_internal.bzl:52`)

|  Change |    Delta |             % |         Time | Caller   | Location                                                      |
| ------: | -------: | ------------: | -----------: | -------- | ------------------------------------------------------------- |
| removed | -10.00ms | 100.0% → 0.0% | 10.0ms → 0ms | `lambda` | `/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:337` |

##### `lambda` (`/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:337`)

|  Change |    Delta |             % |         Time | Caller  | Location                                                     |
| ------: | -------: | ------------: | -----------: | ------- | ------------------------------------------------------------ |
| removed | -10.00ms | 100.0% → 0.0% | 10.0ms → 0ms | `_impl` | `/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:94` |

##### `_get_build_info_files` (`../output_base/external/bazel_tools/tools/build_defs/build_info/bazel_cc_build_info.bzl:33`)

|  Change |    Delta |             % |         Time | Caller  | Location                                                                                     |
| ------: | -------: | ------------: | -----------: | ------- | -------------------------------------------------------------------------------------------- |
| removed | -10.00ms | 100.0% → 0.0% | 10.0ms → 0ms | `_impl` | `../output_base/external/bazel_tools/tools/build_defs/build_info/bazel_cc_build_info.bzl:46` |

##### `_get_tool_for_action` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:21`)

| Change |    Delta |      % |            Time | Caller                 | Location                                                                        |
| -----: | -------: | -----: | --------------: | ---------------------- | ------------------------------------------------------------------------------- |
| -33.3% | -10.00ms | 100.0% | 30.0ms → 20.0ms | `finalize_link_action` | `../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_http_archive_impl` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`)

|  Change |     Delta |             % |             Time | Callee                     | Location                                                                  |
| ------: | --------: | ------------: | ---------------: | -------------------------- | ------------------------------------------------------------------------- |
| +316.4% |   +3.480s | 88.0% → 94.6% |    1.10s → 4.58s | `download_and_extract`     | `<unknown>`                                                               |
| +283.3% | +170.00ms |          4.8% | 60.0ms → 230.0ms | `patch`                    | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143` |
| removed |  -30.00ms |   2.4% → 0.0% |     30.0ms → 0ms | `get_auth`                 | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:519` |
| removed |  -20.00ms |   1.6% → 0.0% |     20.0ms → 0ms | `get_default_canonical_id` | `../output_base/external/bazel_tools/tools/build_defs/repo/cache.bzl:39`  |
| removed |  -10.00ms |   0.8% → 0.0% |     10.0ms → 0ms | `struct`                   | `<unknown>`                                                               |

##### `patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143`)

|  Change |     Delta |             % |            Time | Callee            | Location                                                                 |
| ------: | --------: | ------------: | --------------: | ----------------- | ------------------------------------------------------------------------ |
|     new | +110.00ms |  0.0% → 47.8% |   0ms → 110.0ms | `patch`           | `<unknown>`                                                              |
|  +80.0% |  +40.00ms | 83.3% → 39.1% | 50.0ms → 90.0ms | `_download_patch` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73` |
| removed |  -10.00ms |  16.7% → 0.0% |    10.0ms → 0ms | `len`             | `<unknown>`                                                              |
|     new |  +10.00ms |   0.0% → 4.3% |    0ms → 10.0ms | `report_progress` | `<unknown>`                                                              |
|     new |  +10.00ms |   0.0% → 4.3% |    0ms → 10.0ms | `path`            | `<unknown>`                                                              |

##### `_create_dynamic_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`)

| Change |    Delta |             % |              Time | Callee                               | Location                                                                      |
| -----: | -------: | ------------: | ----------------: | ------------------------------------ | ----------------------------------------------------------------------------- |
| +47.1% | +80.00ms | 73.9% → 73.5% | 170.0ms → 250.0ms | `link_action`                        | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`    |
|    new | +20.00ms |   0.0% → 5.9% |      0ms → 20.0ms | `is_enabled`                         | `<unknown>`                                                                   |
| +33.3% | +10.00ms | 13.0% → 11.8% |   30.0ms → 40.0ms | `_construct_dynamic_library_to_link` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:470` |

##### `(anonymous)` (`../output_base/external/rules_python+/python/versions.bzl:1`)

| Change |    Delta |            % |         Time | Callee                                 | Location                                                                    |
| -----: | -------: | -----------: | -----------: | -------------------------------------- | --------------------------------------------------------------------------- |
|    new | +50.00ms | 0.0% → 62.5% | 0ms → 50.0ms | `parse_runtime_manifest`               | `../output_base/external/rules_python+/python/private/pbs_manifest.bzl:115` |
|    new | +30.00ms | 0.0% → 37.5% | 0ms → 30.0ms | `_tool_versions_from_manifest_entries` | `../output_base/external/rules_python+/python/versions.bzl:341`             |

##### `create_cc_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44`)

|  Change |     Delta |             % |              Time | Callee                                       | Location                                                                          |
| ------: | --------: | ------------: | ----------------: | -------------------------------------------- | --------------------------------------------------------------------------------- |
|  +47.8% | +110.00ms | 36.5% → 48.6% | 230.0ms → 340.0ms | `_create_dynamic_link_actions`               | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`     |
|  -15.8% |  -60.00ms | 60.3% → 45.7% | 380.0ms → 320.0ms | `_create_no_pic_and_pic_static_libs_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545`     |
| removed |  -20.00ms |   3.2% → 0.0% |      20.0ms → 0ms | `list`                                       | `<unknown>`                                                                       |
|     new |  +10.00ms |   0.0% → 1.4% |      0ms → 10.0ms | `struct`                                     | `<unknown>`                                                                       |
|     new |  +10.00ms |   0.0% → 1.4% |      0ms → 10.0ms | `make_library_to_link`                       | `../output_base/external/rules_cc+/cc/private/link/create_library_to_link.bzl:68` |

##### `_compute_public_headers` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:52`)

|  Change |    Delta |             % |            Time | Callee                       | Location                                                                            |
| ------: | -------: | ------------: | --------------: | ---------------------------- | ----------------------------------------------------------------------------------- |
| +200.0% | +20.00ms | 50.0% → 33.3% | 10.0ms → 30.0ms | `declare_shareable_artifact` | `<unknown>`                                                                         |
|     new | +20.00ms |  0.0% → 22.2% |    0ms → 20.0ms | `_join`                      | `../output_base/external/bazel_skylib+/lib/paths.bzl:70`                            |
| removed | -10.00ms |  50.0% → 0.0% |    10.0ms → 0ms | `_repo_relative_path`        | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:35` |
|     new | +10.00ms |  0.0% → 11.1% |    0ms → 10.0ms | `symlink`                    | `<unknown>`                                                                         |
|     new | +10.00ms |  0.0% → 11.1% |    0ms → 10.0ms | `struct`                     | `<unknown>`                                                                         |

##### `parse_modules` (`../output_base/external/rules_python+/python/private/python.bzl:36`)

| Change |    Delta |              % |             Time | Callee                  | Location                                                                    |
| -----: | -------: | -------------: | ---------------: | ----------------------- | --------------------------------------------------------------------------- |
| +66.7% | +40.00ms | 100.0% → 90.9% | 60.0ms → 100.0ms | `_get_toolchain_config` | `../output_base/external/rules_python+/python/private/python.bzl:743 → 835` |
|    new | +10.00ms |    0.0% → 9.1% |     0ms → 10.0ms | `values`                | `<unknown>`                                                                 |

##### `configure_features` (`../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72`)

|  Change |    Delta |             % |            Time | Callee               | Location    |
| ------: | -------: | ------------: | --------------: | -------------------- | ----------- |
| +200.0% | +20.00ms | 25.0% → 33.3% | 10.0ms → 30.0ms | `configure_features` | `<unknown>` |
|     new | +10.00ms |  0.0% → 11.1% |    0ms → 10.0ms | `is_enabled`         | `<unknown>` |

##### `_expand_make_variables_for_copts` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:850`)

| Change |    Delta |             % |            Time | Callee      | Location                                                        |
| -----: | -------: | ------------: | --------------: | ----------- | --------------------------------------------------------------- |
| +80.0% | +40.00ms | 71.4% → 75.0% | 50.0ms → 90.0ms | `_tokenize` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696` |
| +50.0% | +10.00ms | 28.6% → 25.0% | 20.0ms → 30.0ms | `_expand`   | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:624` |

##### `parse_runtime_manifest` (`../output_base/external/rules_python+/python/private/pbs_manifest.bzl:115`)

| Change |    Delta |            % |         Time | Callee           | Location                                                                  |
| -----: | -------: | -----------: | -----------: | ---------------- | ------------------------------------------------------------------------- |
|    new | +40.00ms | 0.0% → 80.0% | 0ms → 40.0ms | `parse_filename` | `../output_base/external/rules_python+/python/private/pbs_manifest.bzl:3` |
|    new | +10.00ms | 0.0% → 20.0% | 0ms → 10.0ms | `split`          | `<unknown>`                                                               |

##### `_populate_from_pbs_manifest` (`../output_base/external/rules_python+/python/private/python.bzl:757`)

| Change |    Delta |            % |         Time | Callee   | Location    |
| -----: | -------: | -----------: | -----------: | -------- | ----------- |
|    new | +20.00ms | 0.0% → 40.0% | 0ms → 20.0ms | `read`   | `<unknown>` |
|    new | +10.00ms | 0.0% → 20.0% | 0ms → 10.0ms | `extend` | `<unknown>` |
|    new | +10.00ms | 0.0% → 20.0% | 0ms → 10.0ms | `format` | `<unknown>` |

##### `_get_toolchain_config` (`../output_base/external/rules_python+/python/private/python.bzl:835`)

| Change |    Delta |              % |            Time | Callee                        | Location                                                               |
| -----: | -------: | -------------: | --------------: | ----------------------------- | ---------------------------------------------------------------------- |
|    new | +50.00ms |   0.0% → 50.0% |    0ms → 50.0ms | `_populate_from_pbs_manifest` | `../output_base/external/rules_python+/python/private/python.bzl:757`  |
| -16.7% | -10.00ms | 100.0% → 50.0% | 60.0ms → 50.0ms | `parse`                       | `../output_base/external/rules_python+/python/private/version.bzl:587` |

##### `_python_impl` (`../output_base/external/rules_python+/python/private/python.bzl:218`)

| Change |    Delta |              % |             Time | Callee          | Location                                                                  |
| -----: | -------: | -------------: | ---------------: | --------------- | ------------------------------------------------------------------------- |
| +83.3% | +50.00ms | 85.7% → 100.0% | 60.0ms → 110.0ms | `parse_modules` | `../output_base/external/rules_python+/python/private/python.bzl:34 → 36` |

##### `_download_patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73`)

| Change |    Delta |      % |            Time | Callee     | Location    |
| -----: | -------: | -----: | --------------: | ---------- | ----------- |
| +80.0% | +40.00ms | 100.0% | 50.0ms → 90.0ms | `download` | `<unknown>` |

##### `_execute_internal` (`../output_base/external/rules_python+/python/private/repo_utils.bzl:115`)

|  Change |    Delta |      % |            Time | Callee    | Location    |
| ------: | -------: | -----: | --------------: | --------- | ----------- |
| +200.0% | +40.00ms | 100.0% | 20.0ms → 60.0ms | `execute` | `<unknown>` |

##### `_execute_unchecked` (`../output_base/external/rules_python+/python/private/repo_utils.bzl:220`)

|  Change |    Delta |      % |            Time | Callee              | Location                                                                       |
| ------: | -------: | -----: | --------------: | ------------------- | ------------------------------------------------------------------------------ |
| +200.0% | +40.00ms | 100.0% | 20.0ms → 60.0ms | `_execute_internal` | `../output_base/external/rules_python+/python/private/repo_utils.bzl:96 → 115` |

##### `_tokenize` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`)

|  Change |    Delta |            % |         Time | Callee | Location    |
| ------: | -------: | -----------: | -----------: | ------ | ----------- |
| removed | -10.00ms | 20.0% → 0.0% | 10.0ms → 0ms | `len`  | `<unknown>` |
|     new | +10.00ms | 0.0% → 11.1% | 0ms → 10.0ms | `join` | `<unknown>` |

##### `parse_filename` (`../output_base/external/rules_python+/python/private/pbs_manifest.bzl:3`)

| Change |    Delta |            % |         Time | Callee         | Location    |
| -----: | -------: | -----------: | -----------: | -------------- | ----------- |
|    new | +10.00ms | 0.0% → 25.0% | 0ms → 10.0ms | `removeprefix` | `<unknown>` |

##### `_local_runtime_repo_impl` (`../output_base/external/rules_python+/python/private/local_runtime_repo.bzl:114`)

|  Change |    Delta |             % |            Time | Callee                      | Location                                                                                |
| ------: | -------: | ------------: | --------------: | --------------------------- | --------------------------------------------------------------------------------------- |
| +200.0% | +40.00ms | 40.0% → 75.0% | 20.0ms → 60.0ms | `_execute_unchecked`        | `../output_base/external/rules_python+/python/private/repo_utils.bzl:201 → 220`         |
| +100.0% | +10.00ms | 20.0% → 25.0% | 10.0ms → 20.0ms | `_resolve_interpreter_path` | `../output_base/external/rules_python+/python/private/local_runtime_repo.bzl:305 → 348` |
| removed | -10.00ms |  20.0% → 0.0% |    10.0ms → 0ms | `symlink`                   | `<unknown>`                                                                             |
| removed | -10.00ms |  20.0% → 0.0% |    10.0ms → 0ms | `lambda`                    | `../output_base/external/rules_python+/python/private/repo_utils.bzl:92`                |

##### `(anonymous)` (`../output_base/external/rules_python+/python/config_settings/BUILD.bazel:1`)

|  Change |    Delta |              % |            Time | Callee                      | Location                                                                           |
| ------: | -------: | -------------: | --------------: | --------------------------- | ---------------------------------------------------------------------------------- |
| +200.0% | +20.00ms | 100.0% → 75.0% | 10.0ms → 30.0ms | `construct_config_settings` | `../output_base/external/rules_python+/python/private/config_settings.bzl:38 → 35` |
|     new | +10.00ms |   0.0% → 25.0% |    0ms → 10.0ms | `string_flag`               | `<unknown>`                                                                        |

##### `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`)

|  Change |    Delta |             % |              Time | Callee                   | Location                                                                     |
| ------: | -------: | ------------: | ----------------: | ------------------------ | ---------------------------------------------------------------------------- |
|  +11.1% | +70.00ms | 88.7% → 94.6% | 630.0ms → 700.0ms | `create_cc_link_actions` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:44` |
| removed | -30.00ms |   4.2% → 0.0% |      30.0ms → 0ms | `same_package_label`     | `<unknown>`                                                                  |
| removed | -10.00ms |   1.4% → 0.0% |      10.0ms → 0ms | `actions2ctx_cheat`      | `<unknown>`                                                                  |
|  -50.0% | -10.00ms |   2.8% → 1.4% |   20.0ms → 10.0ms | `depset`                 | `<unknown>`                                                                  |

##### `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`)

| Change |    Delta |      % |              Time | Callee                                            | Location                                                                                                   |
| -----: | -------: | -----: | ----------------: | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
|  +4.2% | +30.00ms | 100.0% | 710.0ms → 740.0ms | `create_linking_context_from_compilation_outputs` | `../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28` |

##### `_get_execution_requirements` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:24`)

| Change |    Delta |             % |         Time | Callee                       | Location    |
| -----: | -------: | ------------: | -----------: | ---------------------------- | ----------- |
|    new | +20.00ms | 0.0% → 100.0% | 0ms → 20.0ms | `get_execution_requirements` | `<unknown>` |

##### `(anonymous)` (`/virtual_builtins_bzl/exports.bzl:1`)

| Change |    Delta |             % |         Time | Callee       | Location                                   |
| -----: | -------: | ------------: | -----------: | ------------ | ------------------------------------------ |
|    new | +10.00ms | 0.0% → 100.0% | 0ms → 10.0ms | `dict_union` | `/virtual_builtins_bzl/common/util.bzl:17` |

##### `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`)

|  Change |     Delta |             % |            Time | Callee                            | Location                                                                                  |
| ------: | --------: | ------------: | --------------: | --------------------------------- | ----------------------------------------------------------------------------------------- |
|  -17.5% | -200.00ms | 42.9% → 40.9% | 1.14s → 940.0ms | `_compile`                        | `../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`                          |
|  -87.5% |  -70.00ms |   3.0% → 0.4% | 80.0ms → 10.0ms | `_get_linking_contexts_from_deps` | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`                           |
|  -71.4% |  -50.00ms |   2.6% → 0.9% | 70.0ms → 20.0ms | `_get_cc_flags_make_variable`     | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:783`                           |
| +166.7% |  +50.00ms |   1.1% → 3.5% | 30.0ms → 80.0ms | `configure_features`              | `../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72` |
|  -66.7% |  -40.00ms |   2.3% → 0.9% | 60.0ms → 20.0ms | `_get_public_hdrs`                | `../output_base/external/rules_cc+/cc/common/cc_helper.bzl:986`                           |

##### `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)

| Change |     Delta |             % |            Time | Callee             | Location                                                                         |
| -----: | --------: | ------------: | --------------: | ------------------ | -------------------------------------------------------------------------------- |
| -13.5% | -360.00ms | 98.2% → 97.5% |   2.66s → 2.30s | `_cc_library_impl` | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24` |
| +33.3% |  +10.00ms |   1.1% → 1.7% | 30.0ms → 40.0ms | `_impl`            | `../output_base/external/rules_cc+/cc/private/rules_impl/cc_binary_impl.bzl:843` |

##### `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`)

| Change |     Delta |             % |            Time | Callee              | Location                                                              |
| -----: | --------: | ------------: | --------------: | ------------------- | --------------------------------------------------------------------- |
| -16.1% | -180.00ms | 98.2% → 98.9% | 1.12s → 940.0ms | `compile`           | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96` |
| -50.0% |  -10.00ms |   1.8% → 1.1% | 20.0ms → 10.0ms | `check_private_api` | `<unknown>`                                                           |

##### `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`)

|  Change |     Delta |             % |              Time | Callee                                 | Location                                                                               |
| ------: | --------: | ------------: | ----------------: | -------------------------------------- | -------------------------------------------------------------------------------------- |
|  -21.7% | -130.00ms | 53.6% → 50.0% | 600.0ms → 470.0ms | `_create_cc_compile_actions`           | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`                |
|  -50.0% |  -50.00ms |   8.9% → 5.3% |  100.0ms → 50.0ms | `setup_common_compile_build_variables` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186` |
| +200.0% |  +20.00ms |   0.9% → 3.2% |   10.0ms → 30.0ms | `use_pic_for_binaries`                 | `../output_base/external/rules_cc+/cc/common/cc_helper_internal.bzl:415`               |
|   -3.1% |  -10.00ms | 28.6% → 33.0% | 320.0ms → 310.0ms | `_init_cc_compilation_context`         | `../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`   |
| removed |  -10.00ms |   0.9% → 0.0% |      10.0ms → 0ms | `use_pic_for_dynamic_libs`             | `../output_base/external/rules_cc+/cc/common/cc_helper_internal.bzl:424`               |

##### `_resource_set` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`)

| Change |    Delta |             % |              Time | Callee | Location    |
| -----: | -------: | ------------: | ----------------: | ------ | ----------- |
| -37.5% | -90.00ms | 55.8% → 51.7% | 240.0ms → 150.0ms | `max`  | `<unknown>` |

##### `_create_cc_compile_actions` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1071`)

|  Change |    Delta |             % |              Time | Callee                                     | Location                                                                |
| ------: | -------: | ------------: | ----------------: | ------------------------------------------ | ----------------------------------------------------------------------- |
|   -9.7% | -30.00ms | 51.7% → 59.6% | 310.0ms → 280.0ms | `_create_pic_nopic_compile_source_actions` | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1397` |
|  -75.0% | -30.00ms |   6.7% → 2.1% |   40.0ms → 10.0ms | `_calculate_output_name_map_by_type`       | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:2161` |
|  -25.0% | -20.00ms | 13.3% → 12.8% |   80.0ms → 60.0ms | `create_cc_compile_action`                 | `<unknown>`                                                             |
| removed | -10.00ms |   1.7% → 0.0% |      10.0ms → 0ms | `_should_provide_header_modules`           | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:492`  |
| removed | -10.00ms |   1.7% → 0.0% |      10.0ms → 0ms | `_basename_without_extension`              | `../output_base/external/rules_cc+/cc/private/compile/compile.bzl:2210` |

##### `create_compilation_context` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`)

|  Change |    Delta |             % |              Time | Callee                        | Location                                                       |
| ------: | -------: | ------------: | ----------------: | ----------------------------- | -------------------------------------------------------------- |
|  -33.3% | -50.00ms | 62.5% → 66.7% | 150.0ms → 100.0ms | `_merge_compilation_contexts` | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:410` |
| removed | -30.00ms |  12.5% → 0.0% |      30.0ms → 0ms | `create_header_info`          | `<unknown>`                                                    |
| removed | -10.00ms |   4.2% → 0.0% |      10.0ms → 0ms | `depset`                      | `<unknown>`                                                    |

##### `py_toolchain_suite` (`../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:30`)

|  Change |    Delta |             % |            Time | Callee                      | Location                                                                          |
| ------: | -------: | ------------: | --------------: | --------------------------- | --------------------------------------------------------------------------------- |
|  -75.0% | -30.00ms | 40.0% → 33.3% | 40.0ms → 10.0ms | `_internal_toolchain_suite` | `../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:107` |
|  -50.0% | -10.00ms | 20.0% → 33.3% | 20.0ms → 10.0ms | `_config_setting_group`     | `../output_base/external/bazel_skylib+/lib/selects.bzl:79`                        |
| removed | -10.00ms |  10.0% → 0.0% |    10.0ms → 0ms | `format`                    | `<unknown>`                                                                       |
| removed | -10.00ms |  10.0% → 0.0% |    10.0ms → 0ms | `Label`                     | `<unknown>`                                                                       |

##### `(anonymous)` (`../output_base/external/rules_python++python+pythons_hub/BUILD.bazel:1`)

| Change |    Delta |      % |             Time | Callee               | Location                                                                         |
| -----: | -------: | -----: | ---------------: | -------------------- | -------------------------------------------------------------------------------- |
| -70.0% | -70.00ms | 100.0% | 100.0ms → 30.0ms | `py_toolchain_suite` | `../output_base/external/rules_python+/python/private/py_toolchain_suite.bzl:30` |

##### `_get_linking_contexts_from_deps` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`)

|  Change |    Delta |            % |         Time | Callee   | Location    |
| ------: | -------: | -----------: | -----------: | -------- | ----------- |
| removed | -50.00ms | 62.5% → 0.0% | 50.0ms → 0ms | `append` | `<unknown>` |

##### `_create_action_for_static_library` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`)

|  Change |    Delta |             % |              Time | Callee                 | Location                                                                      |
| ------: | -------: | ------------: | ----------------: | ---------------------- | ----------------------------------------------------------------------------- |
|  -24.3% | -90.00ms | 97.4% → 87.5% | 370.0ms → 280.0ms | `link_action`          | `../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`    |
| +200.0% | +20.00ms |   2.6% → 9.4% |   10.0ms → 30.0ms | `_get_linked_artifact` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:512` |

##### `_create_no_pic_and_pic_static_libs_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:545`)

| Change |    Delta |      % |              Time | Callee                              | Location                                                                      |
| -----: | -------: | -----: | ----------------: | ----------------------------------- | ----------------------------------------------------------------------------- |
| -15.8% | -60.00ms | 100.0% | 380.0ms → 320.0ms | `_create_action_for_static_library` | `../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613` |

##### `(anonymous)` (`../output_base/external/rules_rust+/rust/private/clippy.bzl:1`)

|  Change |    Delta |            % |         Time | Callee       | Location    |
| ------: | -------: | -----------: | -----------: | ------------ | ----------- |
| removed | -30.00ms | 60.0% → 0.0% | 30.0ms → 0ms | `aspect`     | `<unknown>` |
| removed | -20.00ms | 40.0% → 0.0% | 20.0ms → 0ms | `label_list` | `<unknown>` |

##### `cc_library` (`../output_base/external/rules_cc+/cc/cc_library.bzl:18`)

| Change |    Delta |      % |             Time | Callee       | Location    |
| -----: | -------: | -----: | ---------------: | ------------ | ----------- |
| -50.0% | -50.00ms | 100.0% | 100.0ms → 50.0ms | `cc_library` | `<unknown>` |

##### `fetch_sdks_by_version` (`../output_base/external/rules_go+/go/private/sdk.bzl:573`)

| Change |    Delta |      % |            Time | Callee     | Location    |
| -----: | -------: | -----: | --------------: | ---------- | ----------- |
| -83.3% | -50.00ms | 100.0% | 60.0ms → 10.0ms | `download` | `<unknown>` |

##### `get_sdks_by_version_cached` (`../output_base/external/rules_go+/go/private/extensions.bzl:205`)

| Change |    Delta |      % |            Time | Callee                  | Location                                                   |
| -----: | -------: | -----: | --------------: | ----------------------- | ---------------------------------------------------------- |
| -83.3% | -50.00ms | 100.0% | 60.0ms → 10.0ms | `fetch_sdks_by_version` | `../output_base/external/rules_go+/go/private/sdk.bzl:573` |

##### `_download_sdk` (`../output_base/external/rules_go+/go/private/extensions.bzl:439`)

| Change |    Delta |      % |            Time | Callee                       | Location                                                          |
| -----: | -------: | -----: | --------------: | ---------------------------- | ----------------------------------------------------------------- |
| -83.3% | -50.00ms | 100.0% | 60.0ms → 10.0ms | `get_sdks_by_version_cached` | `../output_base/external/rules_go+/go/private/extensions.bzl:205` |

##### `_go_sdk_impl` (`../output_base/external/rules_go+/go/private/extensions.bzl:153`)

| Change |    Delta |      % |            Time | Callee          | Location                                                          |
| -----: | -------: | -----: | --------------: | --------------- | ----------------------------------------------------------------- |
| -83.3% | -50.00ms | 100.0% | 60.0ms → 10.0ms | `_download_sdk` | `../output_base/external/rules_go+/go/private/extensions.bzl:439` |

##### `setup_common_compile_build_variables` (`../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186`)

|  Change |    Delta |             % |            Time | Callee                                           | Location                                                                               |
| ------: | -------: | ------------: | --------------: | ------------------------------------------------ | -------------------------------------------------------------------------------------- |
|  -85.7% | -60.00ms | 70.0% → 20.0% | 70.0ms → 10.0ms | `combine_cc_toolchain_variables`                 | `<unknown>`                                                                            |
| +100.0% | +20.00ms | 20.0% → 80.0% | 20.0ms → 40.0ms | `_setup_common_compile_build_variables_internal` | `../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:209` |

##### `_merge_compilation_contexts` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`)

| Change |    Delta |             % |            Time | Callee                         | Location                                                       |
| -----: | -------: | ------------: | --------------: | ------------------------------ | -------------------------------------------------------------- |
| -66.7% | -20.00ms | 20.0% → 10.0% | 30.0ms → 10.0ms | `depset`                       | `<unknown>`                                                    |
| -14.3% | -10.00ms | 46.7% → 60.0% | 70.0ms → 60.0ms | `_flat_depset`                 | `../output_base/external/rules_cc+/cc/private/cc_info.bzl:396` |
|    new | +10.00ms |  0.0% → 10.0% |    0ms → 10.0ms | `to_list`                      | `<unknown>`                                                    |
|    new | +10.00ms |  0.0% → 10.0% |    0ms → 10.0ms | `create_header_info_with_deps` | `<unknown>`                                                    |

##### `read_user_netrc` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:497`)

|  Change |    Delta |            % |         Time | Callee | Location    |
| ------: | -------: | -----------: | -----------: | ------ | ----------- |
| removed | -10.00ms | 33.3% → 0.0% | 10.0ms → 0ms | `path` | `<unknown>` |

##### `get_auth` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:519`)

|  Change |    Delta |             % |         Time | Callee            | Location                                                                  |
| ------: | -------: | ------------: | -----------: | ----------------- | ------------------------------------------------------------------------- |
| removed | -30.00ms | 100.0% → 0.0% | 30.0ms → 0ms | `read_user_netrc` | `../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:497` |

##### `_get_environment_variables` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:33`)

| Change |    Delta |      % |            Time | Callee                      | Location    |
| -----: | -------: | -----: | --------------: | --------------------------- | ----------- |
| -75.0% | -30.00ms | 100.0% | 40.0ms → 10.0ms | `get_environment_variables` | `<unknown>` |

##### `_get_memory_inefficient_command_line` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:30`)

| Change |    Delta |              % |            Time | Callee                                | Location    |
| -----: | -------: | -------------: | --------------: | ------------------------------------- | ----------- |
| -60.0% | -30.00ms | 100.0% → 66.7% | 50.0ms → 20.0ms | `get_memory_inefficient_command_line` | `<unknown>` |

##### `_action_is_enabled` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:27`)

|  Change |    Delta |             % |         Time | Callee              | Location    |
| ------: | -------: | ------------: | -----------: | ------------------- | ----------- |
| removed | -20.00ms | 100.0% → 0.0% | 20.0ms → 0ms | `action_is_enabled` | `<unknown>` |

##### `(anonymous)` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:1`)

|  Change |    Delta |             % |            Time | Callee            | Location    |
| ------: | -------: | ------------: | --------------: | ----------------- | ----------- |
|     new | +20.00ms |  0.0% → 20.0% |    0ms → 20.0ms | `label_list`      | `<unknown>` |
|  -33.3% | -10.00ms | 27.3% → 20.0% | 30.0ms → 20.0ms | `string`          | `<unknown>` |
| removed | -10.00ms |   9.1% → 0.0% |    10.0ms → 0ms | `string_dict`     | `<unknown>` |
|  -50.0% | -10.00ms | 18.2% → 10.0% | 20.0ms → 10.0ms | `repository_rule` | `<unknown>` |
| removed | -10.00ms |   9.1% → 0.0% |    10.0ms → 0ms | `string_list`     | `<unknown>` |

##### `(anonymous)` (`/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:1`)

|  Change |    Delta |             % |         Time | Callee            | Location    |
| ------: | -------: | ------------: | -----------: | ----------------- | ----------- |
| removed | -10.00ms | 100.0% → 0.0% | 10.0ms → 0ms | `exec_transition` | `<unknown>` |

##### `lambda` (`/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:337`)

|  Change |    Delta |             % |         Time | Callee                 | Location                                                 |
| ------: | -------: | ------------: | -----------: | ---------------------- | -------------------------------------------------------- |
| removed | -10.00ms | 100.0% → 0.0% | 10.0ms → 0ms | `_get_current_os_name` | `/virtual_builtins_bzl/common/python/py_internal.bzl:52` |

##### `_impl` (`/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:94`)

|  Change |    Delta |             % |         Time | Callee   | Location                                                      |
| ------: | -------: | ------------: | -----------: | -------- | ------------------------------------------------------------- |
| removed | -10.00ms |  50.0% → 0.0% | 10.0ms → 0ms | `lambda` | `/virtual_builtins_bzl/common/builtin_exec_platforms.bzl:337` |
| removed | -10.00ms |  50.0% → 0.0% | 10.0ms → 0ms | `update` | `<unknown>`                                                   |
|     new | +10.00ms | 0.0% → 100.0% | 0ms → 10.0ms | `values` | `<unknown>`                                                   |

##### `(anonymous)` (`../output_base/external/bazel_tools/tools/res/BUILD:1`)

|  Change |    Delta |             % |         Time | Callee | Location    |
| ------: | -------: | ------------: | -----------: | ------ | ----------- |
| removed | -10.00ms | 100.0% → 0.0% | 10.0ms → 0ms | `glob` | `<unknown>` |

##### `_get_build_info_files` (`../output_base/external/bazel_tools/tools/build_defs/build_info/bazel_cc_build_info.bzl:33`)

|  Change |    Delta |             % |         Time | Callee    | Location    |
| ------: | -------: | ------------: | -----------: | --------- | ----------- |
| removed | -10.00ms | 100.0% → 0.0% | 10.0ms → 0ms | `symlink` | `<unknown>` |

##### `_impl` (`../output_base/external/bazel_tools/tools/build_defs/build_info/bazel_cc_build_info.bzl:46`)

|  Change |    Delta |             % |         Time | Callee                  | Location                                                                                     |
| ------: | -------: | ------------: | -----------: | ----------------------- | -------------------------------------------------------------------------------------------- |
| removed | -10.00ms | 100.0% → 0.0% | 10.0ms → 0ms | `_get_build_info_files` | `../output_base/external/bazel_tools/tools/build_defs/build_info/bazel_cc_build_info.bzl:33` |

##### `_get_tool_for_action` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:21`)

| Change |    Delta |      % |            Time | Callee                | Location    |
| -----: | -------: | -----: | --------------: | --------------------- | ----------- |
| -33.3% | -10.00ms | 100.0% | 30.0ms → 20.0ms | `get_tool_for_action` | `<unknown>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in time spent in their leaf frame.

|  Change |     Delta |             % |             Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------: | --------: | ------------: | ---------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| +316.4% |   +3.480s | 16.0% → 46.8% |    1.10s → 4.58s | `download_and_extract` ← `_http_archive_impl` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|     new | +110.00ms |   0.0% → 1.1% |    0ms → 110.0ms | `patch` ← `patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:143`) ← `_http_archive_impl` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| +150.0% |  +90.00ms |   0.9% → 1.5% | 60.0ms → 150.0ms | `create_cc_compile_action` ← `_create_compile_source_action` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`) ← `_create_pic_nopic_compile_source_actions` (1397) ← `_create_cc_compile_actions` (1071) ← `compile` (96) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                               |
|  +80.0% |  +40.00ms |   0.7% → 0.9% |  50.0ms → 90.0ms | `download` ← `_download_patch` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:73`) ← `patch` (143) ← `_http_archive_impl` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| +200.0% |  +40.00ms |   0.3% → 0.6% |  20.0ms → 60.0ms | `execute` ← `_execute_internal` (`../output_base/external/rules_python+/python/private/repo_utils.bzl:115`) ← `_execute_unchecked` (220) ← `_local_runtime_repo_impl` (`../output_base/external/rules_python+/python/private/local_runtime_repo.bzl:114`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| +133.3% |  +40.00ms |   0.4% → 0.7% |  30.0ms → 70.0ms | `_tokenize` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:696`) ← `_expand_make_variables_for_copts` (850) ← `_get_copts` (867) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|     new |  +40.00ms |   0.0% → 0.4% |     0ms → 40.0ms | `_setup_common_compile_build_variables_internal` (`../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:209`) ← `setup_common_compile_build_variables` (186) ← `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                    |
| +300.0% |  +30.00ms |   0.1% → 0.4% |  10.0ms → 40.0ms | `finalize_link_action` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:25`) ← `link_action` (`../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`) ← `_create_dynamic_link_actions` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:245`) ← `create_cc_link_actions` (44) ← `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`) ← `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`) |
|     new |  +30.00ms |   0.0% → 0.3% |     0ms → 30.0ms | `tag_class` ← `(anonymous)` (`../output_base/external/rules_python+/python/extensions/config.bzl:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|     new |  +30.00ms |   0.0% → 0.3% |     0ms → 30.0ms | `parse_filename` (`../output_base/external/rules_python+/python/private/pbs_manifest.bzl:3`) ← `parse_runtime_manifest` (115) ← `(anonymous)` (`../output_base/external/rules_python+/python/versions.bzl:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|     new |  +30.00ms |   0.0% → 0.3% |     0ms → 30.0ms | `decode` ← `(anonymous)` (`../output_base/external/toml.bzl+/toml/private/decode.bzl:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|     new |  +30.00ms |   0.0% → 0.3% |     0ms → 30.0ms | `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|     new |  +30.00ms |   0.0% → 0.3% |     0ms → 30.0ms | `_init_cc_compilation_context` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`) ← `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                       |
|     new |  +30.00ms |   0.0% → 0.3% |     0ms → 30.0ms | `_collect_native_cc_libraries` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:259`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| +200.0% |  +20.00ms |   0.1% → 0.3% |  10.0ms → 30.0ms | `call` ← `(anonymous)` (`./MODULE.bazel:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| +200.0% |  +20.00ms |   0.1% → 0.3% |  10.0ms → 30.0ms | `configuration_field` ← `(anonymous)` (`../output_base/external/rules_java+/java/common/rules/java_toolchain.bzl:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| +200.0% |  +20.00ms |   0.1% → 0.3% |  10.0ms → 30.0ms | `per_file_copts` ← `get_copts` (`../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365`) ← `_create_compile_source_action` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`) ← `_create_pic_nopic_compile_source_actions` (1397) ← `_create_cc_compile_actions` (1071) ← `compile` (96) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                  |
| +100.0% |  +20.00ms |   0.3% → 0.4% |  20.0ms → 40.0ms | `configure_features` (`../output_base/external/rules_cc+/cc/private/toolchain_config/configure_features.bzl:72`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| +200.0% |  +20.00ms |   0.1% → 0.3% |  10.0ms → 30.0ms | `declare_shareable_artifact` ← `_compute_public_headers` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:52`) ← `_init_cc_compilation_context` (371) ← `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                       |
|     new |  +20.00ms |   0.0% → 0.2% |     0ms → 20.0ms | `use_extension` ← `(anonymous)` (`./MODULE.bazel:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

### Improvements

Call stacks with the largest decrease in time spent in their leaf frame.

|  Change |    Delta |           % |              Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------: | -------: | ----------: | ----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -37.5% | -90.00ms | 3.5% → 1.5% | 240.0ms → 150.0ms | `max` ← `_resource_set` (`../output_base/external/rules_cc+/cc/private/link/finalize_link_action.bzl:462`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -85.7% | -60.00ms | 1.0% → 0.1% |   70.0ms → 10.0ms | `combine_cc_toolchain_variables` ← `setup_common_compile_build_variables` (`../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:186`) ← `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                  |
|  -83.3% | -50.00ms | 0.9% → 0.1% |   60.0ms → 10.0ms | `download` ← `fetch_sdks_by_version` (`../output_base/external/rules_go+/go/private/sdk.bzl:573`) ← `get_sdks_by_version_cached` (`../output_base/external/rules_go+/go/private/extensions.bzl:205`) ← `_download_sdk` (439) ← `_go_sdk_impl` (153)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed | -50.00ms | 0.7% → 0.0% |      50.0ms → 0ms | `append` ← `_get_linking_contexts_from_deps` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:292`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed | -40.00ms | 0.6% → 0.0% |      40.0ms → 0ms | `write` ← `_package_metadata_impl` (`../output_base/external/package_metadata+/rules/package_metadata.bzl:8`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -80.0% | -40.00ms | 0.7% → 0.1% |   50.0ms → 10.0ms | `get_memory_inefficient_command_line` ← `_get_memory_inefficient_command_line` (`/virtual_builtins_bzl/common/cc/cc_common_bazel.bzl:30`) ← `_get_memory_inefficient_command_line` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:167`) ← `_get_cc_flags_make_variable` (`../output_base/external/rules_cc+/cc/common/cc_helper.bzl:783`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                 |
|  -80.0% | -40.00ms | 0.7% → 0.1% |   50.0ms → 10.0ms | `_merge_compilation_contexts` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:410`) ← `create_compilation_context` (276) ← `_init_cc_compilation_context` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`) ← `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                         |
| removed | -40.00ms | 0.6% → 0.0% |      40.0ms → 0ms | `get_copts` (`../output_base/external/rules_cc+/cc/private/compile/compile_build_variables.bzl:365`) ← `_create_compile_source_action` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`) ← `_create_pic_nopic_compile_source_actions` (1397) ← `_create_cc_compile_actions` (1071) ← `compile` (96) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                             |
| removed | -40.00ms | 0.6% → 0.0% |      40.0ms → 0ms | `depset` ← `_flat_depset` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:396`) ← `_merge_compilation_contexts` (410) ← `create_compilation_context` (276) ← `_init_cc_compilation_context` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`) ← `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                       |
| removed | -40.00ms | 0.6% → 0.0% |      40.0ms → 0ms | `bool` ← `link_action` (`../output_base/external/rules_cc+/cc/private/link/cpp_link_action.bzl:25`) ← `_create_action_for_static_library` (`../output_base/external/rules_cc+/cc/private/link/cc_linking_helper.bzl:613`) ← `_create_no_pic_and_pic_static_libs_actions` (545) ← `create_cc_link_actions` (44) ← `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`) ← `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`) |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `use_extension` ← `(anonymous)` (`https://bcr.bazel.build/modules/rules_rust/0.69.0/MODULE.bazel:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `aspect` ← `(anonymous)` (`../output_base/external/rules_rust+/rust/private/clippy.bzl:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `create_header_info` ← `create_compilation_context` (`../output_base/external/rules_cc+/cc/private/cc_info.bzl:276`) ← `_init_cc_compilation_context` (`../output_base/external/rules_cc+/cc/private/compile/cc_compilation_helper.bzl:371`) ← `compile` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:96`) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                        |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `get_artifact_name_for_category` ← `_create_compile_source_action` (`../output_base/external/rules_cc+/cc/private/compile/compile.bzl:1506`) ← `_create_pic_nopic_compile_source_actions` (1397) ← `_create_cc_compile_actions` (1071) ← `compile` (96) ← `_compile` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:440`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                 |
| removed | -30.00ms | 0.4% → 0.0% |      30.0ms → 0ms | `same_package_label` ← `create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/link/create_linking_context_from_compilation_outputs.bzl:28`) ← `_create_linking_context_from_compilation_outputs` (`../output_base/external/rules_cc+/cc/private/cc_common.bzl:347`) ← `_cc_library_impl` (`../output_base/external/rules_cc+/cc/private/rules_impl/cc_library_impl.bzl:24`) ← `proxy` (`../output_base/external/rules_cc+/cc/private/rules_impl/function_providing_rule.bzl:29`)                                                                                                                                                                                                                                                                                           |
| removed | -20.00ms | 0.3% → 0.0% |      20.0ms → 0ms | `get_default_canonical_id` (`../output_base/external/bazel_tools/tools/build_defs/repo/cache.bzl:39`) ← `_http_archive_impl` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed | -20.00ms | 0.3% → 0.0% |      20.0ms → 0ms | `read_user_netrc` (`../output_base/external/bazel_tools/tools/build_defs/repo/utils.bzl:497`) ← `get_auth` (519) ← `_http_archive_impl` (`../output_base/external/bazel_tools/tools/build_defs/repo/http.bzl:194`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed | -20.00ms | 0.3% → 0.0% |      20.0ms → 0ms | `bazel_dep` ← `(anonymous)` (`https://bcr.bazel.build/modules/rules_android/0.7.1/MODULE.bazel:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed | -20.00ms | 0.3% → 0.0% |      20.0ms → 0ms | `print` ← `(anonymous)` (`https://bcr.bazel.build/modules/gazelle/0.27.0/MODULE.bazel:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed | -20.00ms | 0.3% → 0.0% |      20.0ms → 0ms | `module_extension` ← `_as_extension` (`../output_base/external/bazel_skylib+/lib/modules.bzl:17`) ← `(anonymous)` (`../output_base/external/bazel_features+/private/extensions.bzl:1`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
