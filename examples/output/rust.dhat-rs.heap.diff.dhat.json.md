# Allocated heap profile diff

Allocated 3.34 MiB → 6.67 MiB (+3.336 MiB, +100.0%) over 21,924 → 43,843 blocks (160 B per block) in an 851.7ms → 1.01s recording.

| Category         |  Change |        Delta |     % |                Size |          Blocks |
| ---------------- | ------: | -----------: | ----: | ------------------: | --------------: |
| Standard library | +100.0% |   +2.985 MiB | 89.5% | 2.99 MiB → 5.97 MiB |   3,968 → 7,931 |
| Third-party      | +100.0% | +350.649 KiB | 10.3% |   351 KiB → 701 KiB | 16,692 → 33,384 |
| Ours             | +100.0% |   +8.644 KiB |  0.3% | 8.64 KiB → 17.3 KiB |   1,264 → 2,528 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 3.34 MiB → 6.67 MiB (100.0%) json_dhat::main at profiler-md-rust-profile/src/profile.rs
    └── 3.34 MiB → 6.67 MiB (100.0%) std::sync::once_lock::OnceLock<T>::get_or_init at src/sync/once_lock.rs
        └── 3.34 MiB → 6.67 MiB (100.0%) std::sync::once_lock::OnceLock<T>::get_or_try_init
            └── 3.34 MiB → 6.67 MiB (100.0%) std::sync::once_lock::OnceLock<T>::initialize
                └── 3.34 MiB → 6.67 MiB (100.0%) std::sync::once::Once::call_once_force at src/sync/once.rs
                    └── 3.34 MiB → 6.67 MiB (100.0%) <std::sys::sync::once::queue::Once>::call
                        └── 3.34 MiB → 6.67 MiB (100.0%) std::sync::once::Once::call_once_force::{{closure}} at src/sync/once.rs
                            └── 3.34 MiB → 6.67 MiB (100.0%) std::sync::once_lock::OnceLock<T>::initialize::{{closure}} at src/sync/once_lock.rs
                                └── 3.34 MiB → 6.67 MiB (100.0%) std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}
                                    └── 3.34 MiB → 6.67 MiB (100.0%) json_dhat::main::{{closure}} at profiler-md-rust-profile/src/profile.rs
                                        └── 3.34 MiB → 6.67 MiB (100.0%) json_dhat::split_statuses
                                            ├── 1.98 MiB → 3.96 MiB (59.3%) serde_json::de::from_str at serde_json-1.0.141/src/de.rs
                                            │   └── 1.98 MiB → 3.96 MiB (59.3%) serde_json::de::from_trait
                                            │       └── 1.98 MiB → 3.96 MiB (59.3%) serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize at src/value/de.rs
                                            │           └── … 1.98 MiB → 3.96 MiB (59.3%, self 5.7%) <&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any at serde_json-1.0.141/src/de.rs
                                            │               ├── 1.74 MiB → 3.48 MiB (52.2%) <serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map at src/value/de.rs
                                            │               │   ├── 1.58 MiB → 3.17 MiB (47.4%) serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert at serde_json-1.0.141/src/map.rs
                                            │               │   │   └── 1.58 MiB → 3.17 MiB (47.4%) alloc::collections::btree::map::BTreeMap<K,V,A>::insert at collections/btree/map.rs
                                            │               │   │       └── 1.58 MiB → 3.17 MiB (47.4%) alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert at btree/map/entry.rs
                                            │               │   │           └── 1.58 MiB → 3.17 MiB (47.4%) alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry
                                            │               │   │               ├── 841 KiB → 1.64 MiB (24.6%) alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::Edge>::insert_recursing at collections/btree/node.rs
                                            │               │   │               │   ├── 591 KiB → 1.15 MiB (17.3%) alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::Edge>::insert
                                            │               │   │               │   │   └── 591 KiB → 1.15 MiB (17.3%) alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::KV>::split
                                            │               │   │               │   │       └── 591 KiB → 1.15 MiB (17.3%) alloc::collections::btree::node::LeafNode<K,V>::new
                                            │               │   │               │   │           └── 591 KiB → 1.15 MiB (17.3%) alloc::boxed::Box<T,A>::new_uninit_in at alloc/src/boxed.rs
                                            │               │   │               │   │               └── 591 KiB → 1.15 MiB (17.3%) alloc::boxed::Box<T,A>::try_new_uninit_in
                                            │               │   │               │   │                   └── 591 KiB → 1.15 MiB (17.3%) <alloc::alloc::Global as core::alloc::Allocator>::allocate at alloc/src/alloc.rs
                                            │               │   │               │   └── … 250 KiB → 499 KiB (7.3%) <alloc::alloc::Global as core::alloc::Allocator>::allocate at alloc/src/alloc.rs
                                            │               │   │               └── 780 KiB → 1.52 MiB (22.8%) alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Leaf>::new_leaf at collections/btree/node.rs
                                            │               │   │                   └── 780 KiB → 1.52 MiB (22.8%) alloc::collections::btree::node::LeafNode<K,V>::new
                                            │               │   │                       └── 780 KiB → 1.52 MiB (22.8%) alloc::boxed::Box<T,A>::new_uninit_in at alloc/src/boxed.rs
                                            │               │   │                           └── 780 KiB → 1.52 MiB (22.8%) alloc::boxed::Box<T,A>::try_new_uninit_in
                                            │               │   │                               └── 780 KiB → 1.52 MiB (22.8%) <alloc::alloc::Global as core::alloc::Allocator>::allocate at alloc/src/alloc.rs
                                            │               │   ├── … 155 KiB → 309 KiB (4.5%) <serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_any at serde_json-1.0.141/src/de.rs
                                            │               │   └── 8.64 KiB → 17.3 KiB (0.3%) <serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_key_seed at serde_json-1.0.141/src/de.rs
                                            │               │       └── 8.64 KiB → 17.3 KiB (0.3%) <serde_json::value::de::KeyClassifier as serde_core::de::DeserializeSeed>::deserialize at src/value/de.rs
                                            │               │           └── 8.64 KiB → 17.3 KiB (0.3%) <serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_str at serde_core-1.0.230/src/macros.rs
                                            │               │               └── 8.64 KiB → 17.3 KiB (0.3%) <serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_any at src/value/de.rs
                                            │               └── … 45.8 KiB → 91.5 KiB (1.3%) <alloc::alloc::Global as core::alloc::Allocator>::allocate at alloc/src/alloc.rs
                                            └── … 1.35 MiB → 2.7 MiB (40.5%, self 89.5% globally) <alloc::alloc::Global as core::alloc::Allocator>::allocate at alloc/src/alloc.rs
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes allocated within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |        Delta |     % |                Size |          Blocks | Function                                                                                  | Location                       |
| ------: | -----------: | ----: | ------------------: | --------------: | ----------------------------------------------------------------------------------------- | ------------------------------ |
| +100.0% |   +2.985 MiB | 89.5% | 2.99 MiB → 5.97 MiB |   3,968 → 7,931 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate`                              | `alloc/src/alloc.rs`           |
| +100.0% | +196.011 KiB |  5.7% |   196 KiB → 392 KiB |   4,611 → 9,222 | `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` | `serde_json-1.0.141/src/de.rs` |
| +100.0% | +154.637 KiB |  4.5% |   155 KiB → 309 KiB | 12,081 → 24,162 | `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_any`            | `serde_json-1.0.141/src/de.rs` |
| +100.0% |   +8.644 KiB |  0.3% | 8.64 KiB → 17.3 KiB |   1,264 → 2,528 | `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_any`            | `src/value/de.rs`              |

##### Standard library

|  Change |      Delta |     % |                Size |        Blocks | Function                                                     | Location             |
| ------: | ---------: | ----: | ------------------: | ------------: | ------------------------------------------------------------ | -------------------- |
| +100.0% | +2.985 MiB | 89.5% | 2.99 MiB → 5.97 MiB | 3,968 → 7,931 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` | `alloc/src/alloc.rs` |

##### Third-party

|  Change |        Delta |    % |              Size |          Blocks | Function                                                                                  | Location                       |
| ------: | -----------: | ---: | ----------------: | --------------: | ----------------------------------------------------------------------------------------- | ------------------------------ |
| +100.0% | +196.011 KiB | 5.7% | 196 KiB → 392 KiB |   4,611 → 9,222 | `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` | `serde_json-1.0.141/src/de.rs` |
| +100.0% | +154.637 KiB | 4.5% | 155 KiB → 309 KiB | 12,081 → 24,162 | `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_any`            | `serde_json-1.0.141/src/de.rs` |

#### Lines

Lines with the largest change in contribution to each function's self size.

##### `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`)

|  Change |      Delta |      % |                Size |        Blocks | Location                 |
| ------: | ---------: | -----: | ------------------: | ------------: | ------------------------ |
| +100.0% | +2.985 MiB | 100.0% | 2.99 MiB → 5.97 MiB | 3,968 → 7,931 | `alloc/src/alloc.rs:429` |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`)

|  Change |      Delta |     % |                Size |        Blocks | Caller                                        | Location             |
| ------: | ---------: | ----: | ------------------: | ------------: | --------------------------------------------- | -------------------- |
| +100.0% | +1.582 MiB | 53.0% | 1.58 MiB → 3.17 MiB | 2,573 → 5,146 | `alloc::boxed::Box<T,A>::try_new_uninit_in`   | `alloc/src/boxed.rs` |
| +100.0% | +1.402 MiB | 47.0% |  1.4 MiB → 2.81 MiB | 1,395 → 2,785 | `alloc::raw_vec::RawVecInner<A>::finish_grow` | `src/raw_vec/mod.rs` |

##### `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`)

|  Change |        Delta |      % |              Size |        Blocks | Caller                                                                                                | Location          |
| ------: | -----------: | -----: | ----------------: | ------------: | ----------------------------------------------------------------------------------------------------- | ----------------- |
| +100.0% | +196.011 KiB | 100.0% | 196 KiB → 392 KiB | 4,611 → 9,222 | `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` | `src/value/de.rs` |

##### `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`)

|  Change |        Delta |      % |              Size |          Blocks | Caller                                                                            | Location                           |
| ------: | -----------: | -----: | ----------------: | --------------: | --------------------------------------------------------------------------------- | ---------------------------------- |
| +100.0% | +154.637 KiB | 100.0% | 155 KiB → 309 KiB | 12,081 → 24,162 | `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_string` | `serde_core-1.0.230/src/macros.rs` |

##### `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_any` (`src/value/de.rs`)

|  Change |      Delta |      % |                Size |        Blocks | Caller                                                                         | Location                           |
| ------: | ---------: | -----: | ------------------: | ------------: | ------------------------------------------------------------------------------ | ---------------------------------- |
| +100.0% | +8.644 KiB | 100.0% | 8.64 KiB → 17.3 KiB | 1,264 → 2,528 | `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_str` | `serde_core-1.0.230/src/macros.rs` |

### Total size

Every value includes callees.

#### Regressions

Functions with the largest increase in bytes allocated within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |      Delta |      % |                Size |          Blocks | Function                                                                                                                                                    | Location                                  |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `<std::sys::sync::once::queue::Once>::call`                                                                                                                 | `<unknown>`                               |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `json_dhat::main`                                                                                                                                           | `profiler-md-rust-profile/src/profile.rs` |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `json_dhat::main::{{closure}}`                                                                                                                              | `profiler-md-rust-profile/src/profile.rs` |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `json_dhat::split_statuses`                                                                                                                                 | `profiler-md-rust-profile/src/profile.rs` |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once::Once::call_once_force`                                                                                                                    | `src/sync/once.rs`                        |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once::Once::call_once_force::{{closure}}`                                                                                                       | `src/sync/once.rs`                        |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::get_or_init`                                                                                                            | `src/sync/once_lock.rs`                   |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}`                                                                                               | `src/sync/once_lock.rs`                   |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::get_or_try_init`                                                                                                        | `src/sync/once_lock.rs`                   |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::initialize`                                                                                                             | `src/sync/once_lock.rs`                   |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}`                                                                                                | `src/sync/once_lock.rs`                   |
| +100.0% | +2.985 MiB |  89.5% | 2.99 MiB → 5.97 MiB |   3,968 → 7,931 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate`                                                                                                | `alloc/src/alloc.rs`                      |
| +100.0% | +1.979 MiB |  59.3% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any`                                                                   | `serde_json-1.0.141/src/de.rs`            |
| +100.0% | +1.979 MiB |  59.3% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` | `src/value/de.rs`                         |
| +100.0% | +1.979 MiB |  59.3% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `serde_json::de::from_str`                                                                                                                                  | `serde_json-1.0.141/src/de.rs`            |
| +100.0% | +1.979 MiB |  59.3% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `serde_json::de::from_trait`                                                                                                                                | `serde_json-1.0.141/src/de.rs`            |
| +100.0% | +1.979 MiB |  59.3% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize`                                                       | `src/value/de.rs`                         |
| +100.0% | +1.978 MiB |  59.3% | 1.98 MiB → 3.96 MiB | 20,827 → 41,654 | `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` | `src/value/de.rs`                         |
| +100.0% | +1.978 MiB |  59.3% | 1.98 MiB → 3.96 MiB | 20,827 → 41,654 | `serde_core::de::MapAccess::next_value`                                                                                                                     | `src/de/mod.rs`                           |
| +100.0% | +1.971 MiB |  59.1% | 1.97 MiB → 3.94 MiB | 20,837 → 41,674 | `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize`                                                                            | `src/de/mod.rs`                           |

##### Standard library

|  Change |      Delta |      % |                Size |          Blocks | Function                                                                                                    | Location                   |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------------------------------------------------------------------------------------------------- | -------------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `<std::sys::sync::once::queue::Once>::call`                                                                 | `<unknown>`                |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once::Once::call_once_force`                                                                    | `src/sync/once.rs`         |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once::Once::call_once_force::{{closure}}`                                                       | `src/sync/once.rs`         |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::get_or_init`                                                            | `src/sync/once_lock.rs`    |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}`                                               | `src/sync/once_lock.rs`    |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::get_or_try_init`                                                        | `src/sync/once_lock.rs`    |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::initialize`                                                             | `src/sync/once_lock.rs`    |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}`                                                | `src/sync/once_lock.rs`    |
| +100.0% | +2.985 MiB |  89.5% | 2.99 MiB → 5.97 MiB |   3,968 → 7,931 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate`                                                | `alloc/src/alloc.rs`       |
| +100.0% | +1.582 MiB |  47.4% | 1.58 MiB → 3.17 MiB |   2,573 → 5,146 | `alloc::boxed::Box<T,A>::new_uninit_in`                                                                     | `alloc/src/boxed.rs`       |
| +100.0% | +1.582 MiB |  47.4% | 1.58 MiB → 3.17 MiB |   2,573 → 5,146 | `alloc::boxed::Box<T,A>::try_new_uninit_in`                                                                 | `alloc/src/boxed.rs`       |
| +100.0% | +1.582 MiB |  47.4% | 1.58 MiB → 3.17 MiB |   2,573 → 5,146 | `alloc::collections::btree::map::BTreeMap<K,V,A>::insert`                                                   | `collections/btree/map.rs` |
| +100.0% | +1.582 MiB |  47.4% | 1.58 MiB → 3.17 MiB |   2,573 → 5,146 | `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert`                                         | `btree/map/entry.rs`       |
| +100.0% | +1.582 MiB |  47.4% | 1.58 MiB → 3.17 MiB |   2,573 → 5,146 | `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry`                                   | `btree/map/entry.rs`       |
| +100.0% | +1.402 MiB |  42.0% |  1.4 MiB → 2.81 MiB |   1,395 → 2,785 | `alloc::raw_vec::RawVecInner<A>::finish_grow`                                                               | `src/raw_vec/mod.rs`       |
| +100.0% | +1.402 MiB |  42.0% |  1.4 MiB → 2.81 MiB |   1,395 → 2,785 | `alloc::raw_vec::RawVecInner<A>::grow_amortized`                                                            | `src/raw_vec/mod.rs`       |
| +100.0% | +1.352 MiB |  40.5% |  1.35 MiB → 2.7 MiB |   1,080 → 2,160 | `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` | `src/vec/spec_extend.rs`   |
| +100.0% | +1.352 MiB |  40.5% |  1.35 MiB → 2.7 MiB |   1,080 → 2,160 | `alloc::raw_vec::RawVec<T,A>::reserve`                                                                      | `src/raw_vec/mod.rs`       |
| +100.0% | +1.352 MiB |  40.5% |  1.35 MiB → 2.7 MiB |   1,080 → 2,160 | `alloc::raw_vec::RawVecInner<A>::reserve`                                                                   | `src/raw_vec/mod.rs`       |
| +100.0% | +1.352 MiB |  40.5% |  1.35 MiB → 2.7 MiB |   1,080 → 2,160 | `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle`                                            | `src/raw_vec/mod.rs`       |

##### Third-party

|  Change |        Delta |     % |                Size |          Blocks | Function                                                                                  | Location                           |
| ------: | -----------: | ----: | ------------------: | --------------: | ----------------------------------------------------------------------------------------- | ---------------------------------- |
| +100.0% |   +1.979 MiB | 59.3% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` | `serde_json-1.0.141/src/de.rs`     |
| +100.0% |   +1.979 MiB | 59.3% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `serde_json::de::from_str`                                                                | `serde_json-1.0.141/src/de.rs`     |
| +100.0% |   +1.979 MiB | 59.3% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `serde_json::de::from_trait`                                                              | `serde_json-1.0.141/src/de.rs`     |
| +100.0% |    +1.97 MiB | 59.1% | 1.97 MiB → 3.94 MiB | 20,821 → 41,642 | `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed`          | `serde_json-1.0.141/src/de.rs`     |
| +100.0% |   +1.644 MiB | 49.3% | 1.64 MiB → 3.29 MiB | 17,668 → 35,336 | `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed`            | `serde_json-1.0.141/src/de.rs`     |
| +100.0% |   +1.582 MiB | 47.4% | 1.58 MiB → 3.17 MiB |   2,573 → 5,146 | `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert`            | `serde_json-1.0.141/src/map.rs`    |
| +100.0% |    +1.35 MiB | 40.5% |  1.35 MiB → 2.7 MiB |   1,073 → 2,146 | `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map`   | `serde_json-1.0.141/src/ser.rs`    |
| +100.0% |    +1.35 MiB | 40.5% |  1.35 MiB → 2.7 MiB |   1,073 → 2,146 | `serde_json::ser::Formatter::begin_object`                                                | `serde_json-1.0.141/src/ser.rs`    |
| +100.0% | +163.282 KiB |  4.8% |   163 KiB → 327 KiB | 13,345 → 26,690 | `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_key_seed`              | `serde_json-1.0.141/src/de.rs`     |
| +100.0% | +154.637 KiB |  4.5% |   155 KiB → 309 KiB | 12,081 → 24,162 | `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_any`            | `serde_json-1.0.141/src/de.rs`     |
| +100.0% | +154.637 KiB |  4.5% |   155 KiB → 309 KiB | 12,081 → 24,162 | `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_string`         | `serde_core-1.0.230/src/macros.rs` |
| +100.0% |   +8.644 KiB |  0.3% | 8.64 KiB → 17.3 KiB |   1,264 → 2,528 | `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_str`            | `serde_core-1.0.230/src/macros.rs` |
| +100.0% |    +1.24 KiB | <0.1% | 1.24 KiB → 2.48 KiB |          7 → 14 | `<serde_json::read::StrRead as serde_json::read::Read>::parse_str`                        | `serde_json-1.0.141/src/read.rs`   |
| +100.0% |    +1.24 KiB | <0.1% | 1.24 KiB → 2.48 KiB |          7 → 14 | `serde_json::read::SliceRead::parse_str_bytes`                                            | `serde_json-1.0.141/src/read.rs`   |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<std::sys::sync::once::queue::Once>::call` (`<unknown>`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                                   | Location           |
| ------: | ---------: | -----: | ------------------: | --------------: | ---------------------------------------- | ------------------ |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once::Once::call_once_force` | `src/sync/once.rs` |

##### `json_dhat::main::{{closure}}` (`profiler-md-rust-profile/src/profile.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                                                        | Location                |
| ------: | ---------: | -----: | ------------------: | --------------: | ------------------------------------------------------------- | ----------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` | `src/sync/once_lock.rs` |

##### `json_dhat::split_statuses` (`profiler-md-rust-profile/src/profile.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                         | Location                                  |
| ------: | ---------: | -----: | ------------------: | --------------: | ------------------------------ | ----------------------------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `json_dhat::main::{{closure}}` | `profiler-md-rust-profile/src/profile.rs` |

##### `std::sync::once::Once::call_once_force` (`src/sync/once.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                                          | Location                |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------------------------------------- | ----------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::initialize` | `src/sync/once_lock.rs` |

##### `std::sync::once::Once::call_once_force::{{closure}}` (`src/sync/once.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                                      | Location    |
| ------: | ---------: | -----: | ------------------: | --------------: | ------------------------------------------- | ----------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `<std::sys::sync::once::queue::Once>::call` | `<unknown>` |

##### `std::sync::once_lock::OnceLock<T>::get_or_init` (`src/sync/once_lock.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller            | Location                                  |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------- | ----------------------------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `json_dhat::main` | `profiler-md-rust-profile/src/profile.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` (`src/sync/once_lock.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                                                       | Location                |
| ------: | ---------: | -----: | ------------------: | --------------: | ------------------------------------------------------------ | ----------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_try_init` (`src/sync/once_lock.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                                           | Location                |
| ------: | ---------: | -----: | ------------------: | --------------: | ------------------------------------------------ | ----------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::get_or_init` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::initialize` (`src/sync/once_lock.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                                               | Location                |
| ------: | ---------: | -----: | ------------------: | --------------: | ---------------------------------------------------- | ----------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::get_or_try_init` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` (`src/sync/once_lock.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                                                | Location           |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------------------------------------------- | ------------------ |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once::Once::call_once_force::{{closure}}` | `src/sync/once.rs` |

##### `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`)

|  Change |      Delta |     % |                Size |        Blocks | Caller                                        | Location             |
| ------: | ---------: | ----: | ------------------: | ------------: | --------------------------------------------- | -------------------- |
| +100.0% | +1.582 MiB | 53.0% | 1.58 MiB → 3.17 MiB | 2,573 → 5,146 | `alloc::boxed::Box<T,A>::try_new_uninit_in`   | `alloc/src/boxed.rs` |
| +100.0% | +1.402 MiB | 47.0% |  1.4 MiB → 2.81 MiB | 1,395 → 2,785 | `alloc::raw_vec::RawVecInner<A>::finish_grow` | `src/raw_vec/mod.rs` |

##### `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                                                                                                | Location          |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------------------------------------------------------------------------------------------- | ----------------- |
| +100.0% | +1.979 MiB | 100.0% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` | `src/value/de.rs` |

##### `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                                                                                    | Location                       |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------------------------------------------------------------------------------- | ------------------------------ |
| +100.0% | +1.979 MiB | 100.0% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` | `serde_json-1.0.141/src/de.rs` |

##### `serde_json::de::from_str` (`serde_json-1.0.141/src/de.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                      | Location                                  |
| ------: | ---------: | -----: | ------------------: | --------------: | --------------------------- | ----------------------------------------- |
| +100.0% | +1.979 MiB | 100.0% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `json_dhat::split_statuses` | `profiler-md-rust-profile/src/profile.rs` |

##### `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                     | Location                       |
| ------: | ---------: | -----: | ------------------: | --------------: | -------------------------- | ------------------------------ |
| +100.0% | +1.979 MiB | 100.0% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `serde_json::de::from_str` | `serde_json-1.0.141/src/de.rs` |

##### `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                                                                           | Location                       |
| ------: | ---------: | -----: | ------------------: | --------------: | -------------------------------------------------------------------------------- | ------------------------------ |
| +100.0% | +1.979 MiB | 100.0% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `serde_json::de::from_trait`                                                     | `serde_json-1.0.141/src/de.rs` |
| +100.0% | +1.978 MiB |  99.9% | 1.98 MiB → 3.96 MiB | 20,827 → 41,654 | `serde_core::de::MapAccess::next_value`                                          | `src/de/mod.rs`                |
| +100.0% | +1.971 MiB |  99.6% | 1.97 MiB → 3.94 MiB | 20,836 → 41,672 | `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` | `src/de/mod.rs`                |

##### `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                                                                                    | Location                       |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------------------------------------------------------------------------------- | ------------------------------ |
| +100.0% | +1.978 MiB | 100.0% | 1.98 MiB → 3.96 MiB | 20,827 → 41,654 | `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` | `serde_json-1.0.141/src/de.rs` |

##### `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                                                                                                                                                      | Location          |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| +100.0% | +1.978 MiB | 100.0% | 1.98 MiB → 3.96 MiB | 20,827 → 41,654 | `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` | `src/value/de.rs` |

##### `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`)

|  Change |        Delta |      % |                Size |          Blocks | Caller                                                                           | Location                       |
| ------: | -----------: | -----: | ------------------: | --------------: | -------------------------------------------------------------------------------- | ------------------------------ |
| +100.0% |    +1.97 MiB | 100.0% | 1.97 MiB → 3.94 MiB | 20,821 → 41,642 | `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` | `serde_json-1.0.141/src/de.rs` |
| +100.0% |   +1.644 MiB |  83.4% | 1.64 MiB → 3.29 MiB | 17,668 → 35,336 | `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed`   | `serde_json-1.0.141/src/de.rs` |
| +100.0% | +154.637 KiB |   7.7% |   155 KiB → 309 KiB | 12,081 → 24,162 | `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_key_seed`     | `serde_json-1.0.141/src/de.rs` |

##### `alloc::boxed::Box<T,A>::new_uninit_in` (`alloc/src/boxed.rs`)

|  Change |        Delta |     % |                Size |        Blocks | Caller                                                    | Location                    |
| ------: | -----------: | ----: | ------------------: | ------------: | --------------------------------------------------------- | --------------------------- |
| +100.0% |   +1.339 MiB | 84.6% | 1.34 MiB → 2.68 MiB | 2,222 → 4,444 | `alloc::collections::btree::node::LeafNode<K,V>::new`     | `collections/btree/node.rs` |
| +100.0% | +249.539 KiB | 15.4% |   250 KiB → 499 KiB |     351 → 702 | `alloc::collections::btree::node::InternalNode<K,V>::new` | `collections/btree/node.rs` |

##### `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`)

|  Change |      Delta |      % |                Size |        Blocks | Caller                                  | Location             |
| ------: | ---------: | -----: | ------------------: | ------------: | --------------------------------------- | -------------------- |
| +100.0% | +1.582 MiB | 100.0% | 1.58 MiB → 3.17 MiB | 2,573 → 5,146 | `alloc::boxed::Box<T,A>::new_uninit_in` | `alloc/src/boxed.rs` |

##### `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`)

|  Change |      Delta |      % |                Size |        Blocks | Caller                                                                         | Location                        |
| ------: | ---------: | -----: | ------------------: | ------------: | ------------------------------------------------------------------------------ | ------------------------------- |
| +100.0% | +1.582 MiB | 100.0% | 1.58 MiB → 3.17 MiB | 2,573 → 5,146 | `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` | `serde_json-1.0.141/src/map.rs` |

##### `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` (`btree/map/entry.rs`)

|  Change |      Delta |      % |                Size |        Blocks | Caller                                                    | Location                   |
| ------: | ---------: | -----: | ------------------: | ------------: | --------------------------------------------------------- | -------------------------- |
| +100.0% | +1.582 MiB | 100.0% | 1.58 MiB → 3.17 MiB | 2,573 → 5,146 | `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` | `collections/btree/map.rs` |

##### `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`)

|  Change |      Delta |      % |                Size |        Blocks | Caller                                                              | Location             |
| ------: | ---------: | -----: | ------------------: | ------------: | ------------------------------------------------------------------- | -------------------- |
| +100.0% | +1.582 MiB | 100.0% | 1.58 MiB → 3.17 MiB | 2,573 → 5,146 | `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` | `btree/map/entry.rs` |

##### `alloc::raw_vec::RawVecInner<A>::finish_grow` (`src/raw_vec/mod.rs`)

|  Change |      Delta |      % |               Size |        Blocks | Caller                                           | Location             |
| ------: | ---------: | -----: | -----------------: | ------------: | ------------------------------------------------ | -------------------- |
| +100.0% | +1.402 MiB | 100.0% | 1.4 MiB → 2.81 MiB | 1,395 → 2,785 | `alloc::raw_vec::RawVecInner<A>::grow_amortized` | `src/raw_vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::grow_amortized` (`src/raw_vec/mod.rs`)

|  Change |      Delta |     % |               Size |        Blocks | Caller                                                           | Location             |
| ------: | ---------: | ----: | -----------------: | ------------: | ---------------------------------------------------------------- | -------------------- |
| +100.0% | +1.352 MiB | 96.4% | 1.35 MiB → 2.7 MiB | 1,080 → 2,160 | `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` | `src/raw_vec/mod.rs` |
| +100.2% | +51.75 KiB |  3.6% | 51.7 KiB → 103 KiB |     315 → 625 | `alloc::raw_vec::RawVecInner<A>::grow_one`                       | `src/raw_vec/mod.rs` |

##### `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` (`src/vec/spec_extend.rs`)

|  Change |      Delta |      % |               Size |        Blocks | Caller                                    | Location         |
| ------: | ---------: | -----: | -----------------: | ------------: | ----------------------------------------- | ---------------- |
| +100.0% | +1.352 MiB | 100.0% | 1.35 MiB → 2.7 MiB | 1,080 → 2,160 | `alloc::vec::Vec<T,A>::extend_from_slice` | `src/vec/mod.rs` |

##### `alloc::raw_vec::RawVec<T,A>::reserve` (`src/raw_vec/mod.rs`)

|  Change |      Delta |      % |               Size |        Blocks | Caller                          | Location         |
| ------: | ---------: | -----: | -----------------: | ------------: | ------------------------------- | ---------------- |
| +100.0% | +1.352 MiB | 100.0% | 1.35 MiB → 2.7 MiB | 1,080 → 2,160 | `alloc::vec::Vec<T,A>::reserve` | `src/vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::reserve` (`src/raw_vec/mod.rs`)

|  Change |      Delta |      % |               Size |        Blocks | Caller                                 | Location             |
| ------: | ---------: | -----: | -----------------: | ------------: | -------------------------------------- | -------------------- |
| +100.0% | +1.352 MiB | 100.0% | 1.35 MiB → 2.7 MiB | 1,080 → 2,160 | `alloc::raw_vec::RawVec<T,A>::reserve` | `src/raw_vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` (`src/raw_vec/mod.rs`)

|  Change |      Delta |      % |               Size |        Blocks | Caller                                    | Location             |
| ------: | ---------: | -----: | -----------------: | ------------: | ----------------------------------------- | -------------------- |
| +100.0% | +1.352 MiB | 100.0% | 1.35 MiB → 2.7 MiB | 1,080 → 2,160 | `alloc::raw_vec::RawVecInner<A>::reserve` | `src/raw_vec/mod.rs` |

##### `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`)

|  Change |     Delta |      % |                Size |          Blocks | Caller                                    | Location        |
| ------: | --------: | -----: | ------------------: | --------------: | ----------------------------------------- | --------------- |
| +100.0% | +1.97 MiB | 100.0% | 1.97 MiB → 3.94 MiB | 20,821 → 41,642 | `serde_core::de::SeqAccess::next_element` | `src/de/mod.rs` |

##### `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Caller                                       | Location        |
| ------: | ---------: | -----: | ------------------: | --------------: | -------------------------------------------- | --------------- |
| +100.0% | +1.644 MiB | 100.0% | 1.64 MiB → 3.29 MiB | 17,668 → 35,336 | `serde_core::de::MapAccess::next_entry_seed` | `src/de/mod.rs` |

##### `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`)

|  Change |      Delta |      % |                Size |        Blocks | Caller                                                                                                                                                      | Location          |
| ------: | ---------: | -----: | ------------------: | ------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| +100.0% | +1.582 MiB | 100.0% | 1.58 MiB → 3.17 MiB | 2,573 → 5,146 | `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` | `src/value/de.rs` |

##### `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map` (`serde_json-1.0.141/src/ser.rs`)

|  Change |     Delta |      % |               Size |        Blocks | Caller                                                                                              | Location           |
| ------: | --------: | -----: | -----------------: | ------------: | --------------------------------------------------------------------------------------------------- | ------------------ |
| +100.0% | +1.35 MiB | 100.0% | 1.35 MiB → 2.7 MiB | 1,073 → 2,146 | `serde_json::value::ser::<impl serde_core::ser::Serialize for serde_json::value::Value>::serialize` | `src/value/ser.rs` |

##### `serde_json::ser::Formatter::begin_object` (`serde_json-1.0.141/src/ser.rs`)

|  Change |     Delta |      % |               Size |        Blocks | Caller                                                                                  | Location                        |
| ------: | --------: | -----: | -----------------: | ------------: | --------------------------------------------------------------------------------------- | ------------------------------- |
| +100.0% | +1.35 MiB | 100.0% | 1.35 MiB → 2.7 MiB | 1,073 → 2,146 | `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map` | `serde_json-1.0.141/src/ser.rs` |

##### `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_key_seed` (`serde_json-1.0.141/src/de.rs`)

|  Change |        Delta |     % |                Size |          Blocks | Caller                                                                                                                                                      | Location          |
| ------: | -----------: | ----: | ------------------: | --------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| +100.0% | +154.637 KiB | 94.7% |   155 KiB → 309 KiB | 12,081 → 24,162 | `serde_core::de::MapAccess::next_entry_seed`                                                                                                                | `src/de/mod.rs`   |
| +100.0% |   +8.644 KiB |  5.3% | 8.64 KiB → 17.3 KiB |   1,264 → 2,528 | `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` | `src/value/de.rs` |

##### `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`)

|  Change |        Delta |      % |              Size |          Blocks | Caller                                                                            | Location                           |
| ------: | -----------: | -----: | ----------------: | --------------: | --------------------------------------------------------------------------------- | ---------------------------------- |
| +100.0% | +154.637 KiB | 100.0% | 155 KiB → 309 KiB | 12,081 → 24,162 | `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_string` | `serde_core-1.0.230/src/macros.rs` |

##### `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_string` (`serde_core-1.0.230/src/macros.rs`)

|  Change |        Delta |      % |              Size |          Blocks | Caller                                                                                             | Location          |
| ------: | -----------: | -----: | ----------------: | --------------: | -------------------------------------------------------------------------------------------------- | ----------------- |
| +100.0% | +154.637 KiB | 100.0% | 155 KiB → 309 KiB | 12,081 → 24,162 | `serde_core::de::impls::<impl serde_core::de::Deserialize for alloc::string::String>::deserialize` | `src/de/impls.rs` |

##### `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_str` (`serde_core-1.0.230/src/macros.rs`)

|  Change |      Delta |      % |                Size |        Blocks | Caller                                                                                   | Location          |
| ------: | ---------: | -----: | ------------------: | ------------: | ---------------------------------------------------------------------------------------- | ----------------- |
| +100.0% | +8.644 KiB | 100.0% | 8.64 KiB → 17.3 KiB | 1,264 → 2,528 | `<serde_json::value::de::KeyClassifier as serde_core::de::DeserializeSeed>::deserialize` | `src/value/de.rs` |

##### `<serde_json::read::StrRead as serde_json::read::Read>::parse_str` (`serde_json-1.0.141/src/read.rs`)

|  Change |     Delta |      % |                Size | Blocks | Caller                                                                                    | Location                       |
| ------: | --------: | -----: | ------------------: | -----: | ----------------------------------------------------------------------------------------- | ------------------------------ |
| +100.0% | +1.24 KiB | 100.0% | 1.24 KiB → 2.48 KiB | 7 → 14 | `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` | `serde_json-1.0.141/src/de.rs` |

##### `serde_json::read::SliceRead::parse_str_bytes` (`serde_json-1.0.141/src/read.rs`)

|  Change |     Delta |      % |                Size | Blocks | Caller                                                             | Location                         |
| ------: | --------: | -----: | ------------------: | -----: | ------------------------------------------------------------------ | -------------------------------- |
| +100.0% | +1.24 KiB | 100.0% | 1.24 KiB → 2.48 KiB | 7 → 14 | `<serde_json::read::StrRead as serde_json::read::Read>::parse_str` | `serde_json-1.0.141/src/read.rs` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<std::sys::sync::once::queue::Once>::call` (`<unknown>`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                                                | Location           |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------------------------------------------- | ------------------ |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once::Once::call_once_force::{{closure}}` | `src/sync/once.rs` |

##### `json_dhat::main` (`profiler-md-rust-profile/src/profile.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                                           | Location                |
| ------: | ---------: | -----: | ------------------: | --------------: | ------------------------------------------------ | ----------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::get_or_init` | `src/sync/once_lock.rs` |

##### `json_dhat::main::{{closure}}` (`profiler-md-rust-profile/src/profile.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                      | Location                                  |
| ------: | ---------: | -----: | ------------------: | --------------: | --------------------------- | ----------------------------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `json_dhat::split_statuses` | `profiler-md-rust-profile/src/profile.rs` |

##### `json_dhat::split_statuses` (`profiler-md-rust-profile/src/profile.rs`)

|  Change |      Delta |     % |                Size |          Blocks | Callee                                                                                              | Location                       |
| ------: | ---------: | ----: | ------------------: | --------------: | --------------------------------------------------------------------------------------------------- | ------------------------------ |
| +100.0% | +1.979 MiB | 59.3% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `serde_json::de::from_str`                                                                          | `serde_json-1.0.141/src/de.rs` |
| +100.0% |  +1.35 MiB | 40.5% |  1.35 MiB → 2.7 MiB |   1,073 → 2,146 | `serde_json::value::ser::<impl serde_core::ser::Serialize for serde_json::value::Value>::serialize` | `src/value/ser.rs`             |
| +101.6% |     +6 KiB |  0.2% | 5.91 KiB → 11.9 KiB |           6 → 7 | `alloc::vec::Vec<T,A>::push`                                                                        | `src/vec/mod.rs`               |

##### `std::sync::once::Once::call_once_force` (`src/sync/once.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                                      | Location    |
| ------: | ---------: | -----: | ------------------: | --------------: | ------------------------------------------- | ----------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `<std::sys::sync::once::queue::Once>::call` | `<unknown>` |

##### `std::sync::once::Once::call_once_force::{{closure}}` (`src/sync/once.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                                                       | Location                |
| ------: | ---------: | -----: | ------------------: | --------------: | ------------------------------------------------------------ | ----------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_init` (`src/sync/once_lock.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                                               | Location                |
| ------: | ---------: | -----: | ------------------: | --------------: | ---------------------------------------------------- | ----------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::get_or_try_init` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` (`src/sync/once_lock.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                         | Location                                  |
| ------: | ---------: | -----: | ------------------: | --------------: | ------------------------------ | ----------------------------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `json_dhat::main::{{closure}}` | `profiler-md-rust-profile/src/profile.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_try_init` (`src/sync/once_lock.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                                          | Location                |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------------------------------------- | ----------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::initialize` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::initialize` (`src/sync/once_lock.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                                   | Location           |
| ------: | ---------: | -----: | ------------------: | --------------: | ---------------------------------------- | ------------------ |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once::Once::call_once_force` | `src/sync/once.rs` |

##### `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` (`src/sync/once_lock.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                                                        | Location                |
| ------: | ---------: | -----: | ------------------: | --------------: | ------------------------------------------------------------- | ----------------------- |
| +100.0% | +3.336 MiB | 100.0% | 3.34 MiB → 6.67 MiB | 21,924 → 43,843 | `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` | `src/sync/once_lock.rs` |

##### `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                                                                                                                                                      | Location                         |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| +100.0% | +1.979 MiB | 100.0% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` | `src/value/de.rs`                |
| +100.0% | +1.978 MiB |  99.9% | 1.98 MiB → 3.96 MiB | 20,827 → 41,654 | `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` | `src/value/de.rs`                |
| +100.0% |  +1.24 KiB |   0.1% | 1.24 KiB → 2.48 KiB |          7 → 14 | `<serde_json::read::StrRead as serde_json::read::Read>::parse_str`                                                                                          | `serde_json-1.0.141/src/read.rs` |

##### `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`)

|  Change |      Delta |     % |                Size |          Blocks | Callee                                                                         | Location                        |
| ------: | ---------: | ----: | ------------------: | --------------: | ------------------------------------------------------------------------------ | ------------------------------- |
| +100.0% | +1.978 MiB | 99.9% | 1.98 MiB → 3.96 MiB | 20,827 → 41,654 | `serde_core::de::MapAccess::next_value`                                        | `src/de/mod.rs`                 |
| +100.0% |  +1.67 MiB | 84.4% | 1.67 MiB → 3.34 MiB | 20,057 → 40,114 | `serde_core::de::MapAccess::next_entry`                                        | `src/de/mod.rs`                 |
| +100.0% | +1.582 MiB | 80.0% | 1.58 MiB → 3.17 MiB |   2,573 → 5,146 | `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` | `serde_json-1.0.141/src/map.rs` |
| +100.0% | +8.644 KiB |  0.4% | 8.64 KiB → 17.3 KiB |   1,264 → 2,528 | `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_key_seed`   | `serde_json-1.0.141/src/de.rs`  |

##### `serde_json::de::from_str` (`serde_json-1.0.141/src/de.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                       | Location                       |
| ------: | ---------: | -----: | ------------------: | --------------: | ---------------------------- | ------------------------------ |
| +100.0% | +1.979 MiB | 100.0% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `serde_json::de::from_trait` | `serde_json-1.0.141/src/de.rs` |

##### `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                                                                                                | Location          |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------------------------------------------------------------------------------------------- | ----------------- |
| +100.0% | +1.979 MiB | 100.0% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` | `src/value/de.rs` |

##### `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                                                                                    | Location                       |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------------------------------------------------------------------------------- | ------------------------------ |
| +100.0% | +1.979 MiB | 100.0% | 1.98 MiB → 3.96 MiB | 20,845 → 41,690 | `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` | `serde_json-1.0.141/src/de.rs` |

##### `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`)

|  Change |      Delta |     % |                Size |          Blocks | Callee                                    | Location         |
| ------: | ---------: | ----: | ------------------: | --------------: | ----------------------------------------- | ---------------- |
| +100.0% |  +1.97 MiB | 99.6% | 1.97 MiB → 3.94 MiB | 20,821 → 41,642 | `serde_core::de::SeqAccess::next_element` | `src/de/mod.rs`  |
| +100.0% | +45.75 KiB |  2.3% | 45.8 KiB → 91.5 KiB |       309 → 618 | `alloc::vec::Vec<T,A>::push`              | `src/vec/mod.rs` |

##### `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                                                                                                | Location          |
| ------: | ---------: | -----: | ------------------: | --------------: | ----------------------------------------------------------------------------------------------------- | ----------------- |
| +100.0% | +1.978 MiB | 100.0% | 1.98 MiB → 3.96 MiB | 20,827 → 41,654 | `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` | `src/value/de.rs` |

##### `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`)

|  Change |        Delta |      % |                Size |          Blocks | Callee                                                                                                | Location          |
| ------: | -----------: | -----: | ------------------: | --------------: | ----------------------------------------------------------------------------------------------------- | ----------------- |
| +100.0% |   +1.971 MiB | 100.0% | 1.97 MiB → 3.94 MiB | 20,836 → 41,672 | `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` | `src/value/de.rs` |
| +100.0% | +154.637 KiB |   7.7% |   155 KiB → 309 KiB | 12,081 → 24,162 | `serde_core::de::impls::<impl serde_core::de::Deserialize for alloc::string::String>::deserialize`    | `src/de/impls.rs` |

##### `alloc::boxed::Box<T,A>::new_uninit_in` (`alloc/src/boxed.rs`)

|  Change |      Delta |      % |                Size |        Blocks | Callee                                      | Location             |
| ------: | ---------: | -----: | ------------------: | ------------: | ------------------------------------------- | -------------------- |
| +100.0% | +1.582 MiB | 100.0% | 1.58 MiB → 3.17 MiB | 2,573 → 5,146 | `alloc::boxed::Box<T,A>::try_new_uninit_in` | `alloc/src/boxed.rs` |

##### `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`)

|  Change |      Delta |      % |                Size |        Blocks | Callee                                                       | Location             |
| ------: | ---------: | -----: | ------------------: | ------------: | ------------------------------------------------------------ | -------------------- |
| +100.0% | +1.582 MiB | 100.0% | 1.58 MiB → 3.17 MiB | 2,573 → 5,146 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` | `alloc/src/alloc.rs` |

##### `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`)

|  Change |      Delta |      % |                Size |        Blocks | Callee                                                              | Location             |
| ------: | ---------: | -----: | ------------------: | ------------: | ------------------------------------------------------------------- | -------------------- |
| +100.0% | +1.582 MiB | 100.0% | 1.58 MiB → 3.17 MiB | 2,573 → 5,146 | `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` | `btree/map/entry.rs` |

##### `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` (`btree/map/entry.rs`)

|  Change |      Delta |      % |                Size |        Blocks | Callee                                                                    | Location             |
| ------: | ---------: | -----: | ------------------: | ------------: | ------------------------------------------------------------------------- | -------------------- |
| +100.0% | +1.582 MiB | 100.0% | 1.58 MiB → 3.17 MiB | 2,573 → 5,146 | `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` | `btree/map/entry.rs` |

##### `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`)

|  Change |        Delta |     % |               Size |        Blocks | Callee                                                                                                                                                                                                                                              | Location                    |
| ------: | -----------: | ----: | -----------------: | ------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| +100.0% | +840.804 KiB | 51.9% | 841 KiB → 1.64 MiB | 1,309 → 2,618 | `alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::Edge>::insert_recursing` | `collections/btree/node.rs` |
| +100.0% | +780.125 KiB | 48.1% | 780 KiB → 1.52 MiB | 1,264 → 2,528 | `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Leaf>::new_leaf`                                                                                              | `collections/btree/node.rs` |

##### `alloc::raw_vec::RawVecInner<A>::finish_grow` (`src/raw_vec/mod.rs`)

|  Change |      Delta |      % |               Size |        Blocks | Callee                                                       | Location             |
| ------: | ---------: | -----: | -----------------: | ------------: | ------------------------------------------------------------ | -------------------- |
| +100.0% | +1.402 MiB | 100.0% | 1.4 MiB → 2.81 MiB | 1,395 → 2,785 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` | `alloc/src/alloc.rs` |

##### `alloc::raw_vec::RawVecInner<A>::grow_amortized` (`src/raw_vec/mod.rs`)

|  Change |      Delta |      % |               Size |        Blocks | Callee                                        | Location             |
| ------: | ---------: | -----: | -----------------: | ------------: | --------------------------------------------- | -------------------- |
| +100.0% | +1.402 MiB | 100.0% | 1.4 MiB → 2.81 MiB | 1,395 → 2,785 | `alloc::raw_vec::RawVecInner<A>::finish_grow` | `src/raw_vec/mod.rs` |

##### `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` (`src/vec/spec_extend.rs`)

|  Change |      Delta |      % |               Size |        Blocks | Callee                                  | Location         |
| ------: | ---------: | -----: | -----------------: | ------------: | --------------------------------------- | ---------------- |
| +100.0% | +1.352 MiB | 100.0% | 1.35 MiB → 2.7 MiB | 1,080 → 2,160 | `alloc::vec::Vec<T,A>::append_elements` | `src/vec/mod.rs` |

##### `alloc::raw_vec::RawVec<T,A>::reserve` (`src/raw_vec/mod.rs`)

|  Change |      Delta |      % |               Size |        Blocks | Callee                                    | Location             |
| ------: | ---------: | -----: | -----------------: | ------------: | ----------------------------------------- | -------------------- |
| +100.0% | +1.352 MiB | 100.0% | 1.35 MiB → 2.7 MiB | 1,080 → 2,160 | `alloc::raw_vec::RawVecInner<A>::reserve` | `src/raw_vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::reserve` (`src/raw_vec/mod.rs`)

|  Change |      Delta |      % |               Size |        Blocks | Callee                                                           | Location             |
| ------: | ---------: | -----: | -----------------: | ------------: | ---------------------------------------------------------------- | -------------------- |
| +100.0% | +1.352 MiB | 100.0% | 1.35 MiB → 2.7 MiB | 1,080 → 2,160 | `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` | `src/raw_vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` (`src/raw_vec/mod.rs`)

|  Change |      Delta |      % |               Size |        Blocks | Callee                                           | Location             |
| ------: | ---------: | -----: | -----------------: | ------------: | ------------------------------------------------ | -------------------- |
| +100.0% | +1.352 MiB | 100.0% | 1.35 MiB → 2.7 MiB | 1,080 → 2,160 | `alloc::raw_vec::RawVecInner<A>::grow_amortized` | `src/raw_vec/mod.rs` |

##### `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`)

|  Change |     Delta |      % |                Size |          Blocks | Callee                                                                           | Location        |
| ------: | --------: | -----: | ------------------: | --------------: | -------------------------------------------------------------------------------- | --------------- |
| +100.0% | +1.97 MiB | 100.0% | 1.97 MiB → 3.94 MiB | 20,821 → 41,642 | `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` | `src/de/mod.rs` |

##### `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`)

|  Change |      Delta |      % |                Size |          Blocks | Callee                                                                           | Location        |
| ------: | ---------: | -----: | ------------------: | --------------: | -------------------------------------------------------------------------------- | --------------- |
| +100.0% | +1.644 MiB | 100.0% | 1.64 MiB → 3.29 MiB | 17,668 → 35,336 | `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` | `src/de/mod.rs` |

##### `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`)

|  Change |      Delta |      % |                Size |        Blocks | Callee                                                    | Location                   |
| ------: | ---------: | -----: | ------------------: | ------------: | --------------------------------------------------------- | -------------------------- |
| +100.0% | +1.582 MiB | 100.0% | 1.58 MiB → 3.17 MiB | 2,573 → 5,146 | `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` | `collections/btree/map.rs` |

##### `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map` (`serde_json-1.0.141/src/ser.rs`)

|  Change |     Delta |      % |               Size |        Blocks | Callee                                     | Location                        |
| ------: | --------: | -----: | -----------------: | ------------: | ------------------------------------------ | ------------------------------- |
| +100.0% | +1.35 MiB | 100.0% | 1.35 MiB → 2.7 MiB | 1,073 → 2,146 | `serde_json::ser::Formatter::begin_object` | `serde_json-1.0.141/src/ser.rs` |

##### `serde_json::ser::Formatter::begin_object` (`serde_json-1.0.141/src/ser.rs`)

|  Change |     Delta |      % |               Size |        Blocks | Callee                                                        | Location          |
| ------: | --------: | -----: | -----------------: | ------------: | ------------------------------------------------------------- | ----------------- |
| +100.0% | +1.35 MiB | 100.0% | 1.35 MiB → 2.7 MiB | 1,073 → 2,146 | `std::io::impls::<impl std::io::Write for &mut W>::write_all` | `src/io/impls.rs` |

##### `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_key_seed` (`serde_json-1.0.141/src/de.rs`)

|  Change |        Delta |     % |                Size |          Blocks | Callee                                                                                   | Location          |
| ------: | -----------: | ----: | ------------------: | --------------: | ---------------------------------------------------------------------------------------- | ----------------- |
| +100.0% | +154.637 KiB | 94.7% |   155 KiB → 309 KiB | 12,081 → 24,162 | `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize`         | `src/de/mod.rs`   |
| +100.0% |   +8.644 KiB |  5.3% | 8.64 KiB → 17.3 KiB |   1,264 → 2,528 | `<serde_json::value::de::KeyClassifier as serde_core::de::DeserializeSeed>::deserialize` | `src/value/de.rs` |

##### `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_string` (`serde_core-1.0.230/src/macros.rs`)

|  Change |        Delta |      % |              Size |          Blocks | Callee                                                                         | Location                       |
| ------: | -----------: | -----: | ----------------: | --------------: | ------------------------------------------------------------------------------ | ------------------------------ |
| +100.0% | +154.637 KiB | 100.0% | 155 KiB → 309 KiB | 12,081 → 24,162 | `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_any` | `serde_json-1.0.141/src/de.rs` |

##### `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_str` (`serde_core-1.0.230/src/macros.rs`)

|  Change |      Delta |      % |                Size |        Blocks | Callee                                                                         | Location          |
| ------: | ---------: | -----: | ------------------: | ------------: | ------------------------------------------------------------------------------ | ----------------- |
| +100.0% | +8.644 KiB | 100.0% | 8.64 KiB → 17.3 KiB | 1,264 → 2,528 | `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_any` | `src/value/de.rs` |

##### `<serde_json::read::StrRead as serde_json::read::Read>::parse_str` (`serde_json-1.0.141/src/read.rs`)

|  Change |     Delta |      % |                Size | Blocks | Callee                                         | Location                         |
| ------: | --------: | -----: | ------------------: | -----: | ---------------------------------------------- | -------------------------------- |
| +100.0% | +1.24 KiB | 100.0% | 1.24 KiB → 2.48 KiB | 7 → 14 | `serde_json::read::SliceRead::parse_str_bytes` | `serde_json-1.0.141/src/read.rs` |

##### `serde_json::read::SliceRead::parse_str_bytes` (`serde_json-1.0.141/src/read.rs`)

|  Change |     Delta |      % |                Size | Blocks | Callee                                    | Location         |
| ------: | --------: | -----: | ------------------: | -----: | ----------------------------------------- | ---------------- |
| +100.0% | +1.24 KiB | 100.0% | 1.24 KiB → 2.48 KiB | 7 → 14 | `alloc::vec::Vec<T,A>::extend_from_slice` | `src/vec/mod.rs` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes allocated in their leaf frame.

Common call stack: `json_dhat::split_statuses` (`profiler-md-rust-profile/src/profile.rs`) ← `json_dhat::main::{{closure}}` ← `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` (`src/sync/once_lock.rs`) ← `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` ← `std::sync::once::Once::call_once_force::{{closure}}` (`src/sync/once.rs`) ← `<std::sys::sync::once::queue::Once>::call` ← `std::sync::once::Once::call_once_force` (`src/sync/once.rs`) ← `std::sync::once_lock::OnceLock<T>::initialize` (`src/sync/once_lock.rs`) ← `std::sync::once_lock::OnceLock<T>::get_or_try_init` ← `std::sync::once_lock::OnceLock<T>::get_or_init` ← `json_dhat::main` (`profiler-md-rust-profile/src/profile.rs`)

|  Change |        Delta |     % |                Size |         Blocks | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------: | -----------: | ----: | ------------------: | -------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +100.0% |    +1.35 MiB | 40.5% |  1.35 MiB → 2.7 MiB |  1,073 → 2,146 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::raw_vec::RawVecInner<A>::finish_grow` (`src/raw_vec/mod.rs`) ← `alloc::raw_vec::RawVecInner<A>::grow_amortized` ← `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` ← `alloc::raw_vec::RawVecInner<A>::reserve` ← `alloc::raw_vec::RawVec<T,A>::reserve` ← `alloc::vec::Vec<T,A>::reserve` (`src/vec/mod.rs`) ← `alloc::vec::Vec<T,A>::append_elements` ← `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` (`src/vec/spec_extend.rs`) ← `alloc::vec::Vec<T,A>::extend_from_slice` (`src/vec/mod.rs`) ← `std::io::impls::<impl std::io::Write for alloc::vec::Vec<u8,A>>::write_all` (`src/io/impls.rs`) ← `std::io::impls::<impl std::io::Write for &mut W>::write_all` ← `serde_json::ser::Formatter::begin_object` (`serde_json-1.0.141/src/ser.rs`) ← `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map` ← `serde_json::value::ser::<impl serde_core::ser::Serialize for serde_json::value::Value>::serialize` (`src/value/ser.rs`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| +100.0% | +296.867 KiB |  8.7% |   297 KiB → 594 KiB |      481 → 962 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::LeafNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::KV>::split` ← `alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::Edge>::insert` ← `alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::Edge>::insert_recursing` ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| +100.0% | +180.218 KiB |  5.3% |   180 KiB → 360 KiB |      292 → 584 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::LeafNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::KV>::split` ← `alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::Edge>::insert` ← `alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::Edge>::insert_recursing` ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| +100.0% | +168.492 KiB |  4.9% |   168 KiB → 337 KiB |      273 → 546 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::LeafNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Leaf>::new_leaf` ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| +100.0% | +151.828 KiB |  4.4% |   152 KiB → 304 KiB |      246 → 492 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::LeafNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Leaf>::new_leaf` ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| +100.0% | +122.992 KiB |  3.6% |   123 KiB → 246 KiB |      173 → 346 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::InternalNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Internal>::new_internal` ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::LeafOrInternal>::push_internal_level::{{closure}}` ← `alloc::collections::btree::mem::take_mut::{{closure}}` (`collections/btree/mem.rs`) ← `alloc::collections::btree::mem::replace` ← `alloc::collections::btree::mem::take_mut` ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::LeafOrInternal>::push_internal_level` (`collections/btree/node.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry::{{closure}}` (`btree/map/entry.rs`) ← `alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::Edge>::insert_recursing` (`collections/btree/node.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| +100.0% | +111.093 KiB |  3.3% |   111 KiB → 222 KiB |      180 → 360 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::LeafNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::KV>::split` ← `alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::Edge>::insert` ← `alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::Edge>::insert_recursing` ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| +100.0% |  +95.671 KiB |  2.8% |  95.7 KiB → 191 KiB |  2,008 → 4,016 | `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| +100.0% |  +77.873 KiB |  2.3% |  77.9 KiB → 156 KiB | 5,806 → 11,612 | `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_string` (`serde_core-1.0.230/src/macros.rs`) ← `serde_core::de::impls::<impl serde_core::de::Deserialize for alloc::string::String>::deserialize` (`src/de/impls.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_key_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| +100.0% |  +71.093 KiB |  2.1% |  71.1 KiB → 142 KiB |      100 → 200 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::InternalNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Internal>::new_internal` ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::LeafOrInternal>::push_internal_level::{{closure}}` ← `alloc::collections::btree::mem::take_mut::{{closure}}` (`collections/btree/mem.rs`) ← `alloc::collections::btree::mem::replace` ← `alloc::collections::btree::mem::take_mut` ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::LeafOrInternal>::push_internal_level` (`collections/btree/node.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry::{{closure}}` (`btree/map/entry.rs`) ← `alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::Edge>::insert_recursing` (`collections/btree/node.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| +100.0% |  +65.421 KiB |  1.9% |  65.4 KiB → 131 KiB |      106 → 212 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::LeafNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Leaf>::new_leaf` ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| +100.0% |  +61.718 KiB |  1.8% |  61.7 KiB → 123 KiB |      100 → 200 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::LeafNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Leaf>::new_leaf` ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| +100.0% |  +61.718 KiB |  1.8% |  61.7 KiB → 123 KiB |      100 → 200 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::LeafNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Leaf>::new_leaf` ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| +100.0% |  +61.718 KiB |  1.8% |  61.7 KiB → 123 KiB |      100 → 200 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::LeafNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Leaf>::new_leaf` ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| +100.0% |  +51.898 KiB |  1.5% |  51.9 KiB → 104 KiB |       73 → 146 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::InternalNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Internal>::new_internal` ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::LeafOrInternal>::push_internal_level::{{closure}}` ← `alloc::collections::btree::mem::take_mut::{{closure}}` (`collections/btree/mem.rs`) ← `alloc::collections::btree::mem::replace` ← `alloc::collections::btree::mem::take_mut` ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::LeafOrInternal>::push_internal_level` (`collections/btree/node.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry::{{closure}}` (`btree/map/entry.rs`) ← `alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::Edge>::insert_recursing` (`collections/btree/node.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                              |
| +100.0% |  +51.843 KiB |  1.5% |  51.8 KiB → 104 KiB |       84 → 168 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::LeafNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Leaf>::new_leaf` ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| +100.0% |  +45.574 KiB |  1.3% | 45.6 KiB → 91.1 KiB |  1,195 → 2,390 | `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| +100.0% |  +45.054 KiB |  1.3% | 45.1 KiB → 90.1 KiB |       73 → 146 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::LeafNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Leaf>::new_leaf` ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str` |
| +100.0% |  +45.054 KiB |  1.3% | 45.1 KiB → 90.1 KiB |       73 → 146 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::boxed::Box<T,A>::try_new_uninit_in` (`alloc/src/boxed.rs`) ← `alloc::boxed::Box<T,A>::new_uninit_in` ← `alloc::collections::btree::node::LeafNode<K,V>::new` (`collections/btree/node.rs`) ← `alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Leaf>::new_leaf` ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry` (`btree/map/entry.rs`) ← `alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert` ← `alloc::collections::btree::map::BTreeMap<K,V,A>::insert` (`collections/btree/map.rs`) ← `serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert` (`serde_json-1.0.141/src/map.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| +100.0% |  +44.515 KiB |  1.3% |   44.5 KiB → 89 KiB |  3,079 → 6,158 | `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `<serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_string` (`serde_core-1.0.230/src/macros.rs`) ← `serde_core::de::impls::<impl serde_core::de::Deserialize for alloc::string::String>::deserialize` (`src/de/impls.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_key_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::MapAccess<R> as serde_core::de::MapAccess>::next_value_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::MapAccess::next_entry_seed` (`src/de/mod.rs`) ← `serde_core::de::MapAccess::next_entry` ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `<core::marker::PhantomData<T> as serde_core::de::DeserializeSeed>::deserialize` (`src/de/mod.rs`) ← `<serde_json::de::SeqAccess<R> as serde_core::de::SeqAccess>::next_element_seed` (`serde_json-1.0.141/src/de.rs`) ← `serde_core::de::SeqAccess::next_element` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_seq` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_core::de::MapAccess::next_value` (`src/de/mod.rs`) ← `<serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map` (`src/value/de.rs`) ← `<&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize` (`src/value/de.rs`) ← `serde_json::de::from_trait` (`serde_json-1.0.141/src/de.rs`) ← `serde_json::de::from_str`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

# Peak memory profile diff

Held 2.65 MiB → 3.33 MiB (+695 KiB, +25.6%) over 20,934 → 21,034 blocks (133 B → 166 B per block) in an 851.7ms → 1.01s recording.

| Category         | Change |    Delta |             % |               Size |        Blocks |
| ---------------- | -----: | -------: | ------------: | -----------------: | ------------: |
| Standard library | +29.5% | +695 KiB | 86.8% → 89.5% | 2.3 MiB → 2.98 MiB | 2,978 → 3,078 |
| Third-party      |   0.0% |      0 B | 12.9% → 10.3% |            351 KiB |        16,692 |
| Ours             |   0.0% |      0 B |          0.3% |           8.64 KiB |         1,264 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 2.65 MiB → 3.33 MiB (100.0%) json_dhat::main at profiler-md-rust-profile/src/profile.rs
    └── 2.65 MiB → 3.33 MiB (100.0%) std::sync::once_lock::OnceLock<T>::get_or_init at src/sync/once_lock.rs
        └── 2.65 MiB → 3.33 MiB (100.0%) std::sync::once_lock::OnceLock<T>::get_or_try_init
            └── 2.65 MiB → 3.33 MiB (100.0%) std::sync::once_lock::OnceLock<T>::initialize
                └── 2.65 MiB → 3.33 MiB (100.0%) std::sync::once::Once::call_once_force at src/sync/once.rs
                    └── 2.65 MiB → 3.33 MiB (100.0%) <std::sys::sync::once::queue::Once>::call
                        └── 2.65 MiB → 3.33 MiB (100.0%) std::sync::once::Once::call_once_force::{{closure}} at src/sync/once.rs
                            └── 2.65 MiB → 3.33 MiB (100.0%) std::sync::once_lock::OnceLock<T>::initialize::{{closure}} at src/sync/once_lock.rs
                                └── 2.65 MiB → 3.33 MiB (100.0%) std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}
                                    └── 2.65 MiB → 3.33 MiB (100.0%) json_dhat::main::{{closure}} at profiler-md-rust-profile/src/profile.rs
                                        └── 2.65 MiB → 3.33 MiB (100.0%) json_dhat::split_statuses
                                            ├── 1.97 MiB (74.4% → 59.3%) serde_json::de::from_str at serde_json-1.0.141/src/de.rs
                                            │   └── 1.97 MiB (74.4% → 59.3%) serde_json::de::from_trait
                                            │       └── 1.97 MiB (74.4% → 59.3%) serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize at src/value/de.rs
                                            │           └── … 1.97 MiB (74.4% → 59.3%, self 7.2% → 5.7%) <&mut serde_json::de::Deserializer<R> as serde_core::de::Deserializer>::deserialize_any at serde_json-1.0.141/src/de.rs
                                            │               ├── 1.74 MiB (65.7% → 52.3%) <serde_json::value::de::<impl serde_core::de::Deserialize for serde_json::value::Value>::deserialize::ValueVisitor as serde_core::de::Visitor>::visit_map at src/value/de.rs
                                            │               │   ├── 1.58 MiB (59.7% → 47.5%) serde_json::map::Map<alloc::string::String,serde_json::value::Value>::insert at serde_json-1.0.141/src/map.rs
                                            │               │   │   └── 1.58 MiB (59.7% → 47.5%) alloc::collections::btree::map::BTreeMap<K,V,A>::insert at collections/btree/map.rs
                                            │               │   │       └── 1.58 MiB (59.7% → 47.5%) alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert at btree/map/entry.rs
                                            │               │   │           └── 1.58 MiB (59.7% → 47.5%) alloc::collections::btree::map::entry::VacantEntry<K,V,A>::insert_entry
                                            │               │   │               ├── 841 KiB (30.9% → 24.6%) alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::Edge>::insert_recursing at collections/btree/node.rs
                                            │               │   │               │   ├── 591 KiB (21.8% → 17.3%) alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::Edge>::insert
                                            │               │   │               │   │   └── 591 KiB (21.8% → 17.3%) alloc::collections::btree::node::Handle<alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Mut,K,V,alloc::collections::btree::node::marker::Leaf>,alloc::collections::btree::node::marker::KV>::split
                                            │               │   │               │   │       └── 591 KiB (21.8% → 17.3%) alloc::collections::btree::node::LeafNode<K,V>::new
                                            │               │   │               │   │           └── 591 KiB (21.8% → 17.3%) alloc::boxed::Box<T,A>::new_uninit_in at alloc/src/boxed.rs
                                            │               │   │               │   │               └── 591 KiB (21.8% → 17.3%) alloc::boxed::Box<T,A>::try_new_uninit_in
                                            │               │   │               │   │                   └── 591 KiB (21.8% → 17.3%) <alloc::alloc::Global as core::alloc::Allocator>::allocate at alloc/src/alloc.rs
                                            │               │   │               │   └── … 250 KiB (9.2% → 7.3%) <alloc::alloc::Global as core::alloc::Allocator>::allocate at alloc/src/alloc.rs
                                            │               │   │               └── 780 KiB (28.7% → 22.9%) alloc::collections::btree::node::NodeRef<alloc::collections::btree::node::marker::Owned,K,V,alloc::collections::btree::node::marker::Leaf>::new_leaf at collections/btree/node.rs
                                            │               │   │                   └── 780 KiB (28.7% → 22.9%) alloc::collections::btree::node::LeafNode<K,V>::new
                                            │               │   │                       └── 780 KiB (28.7% → 22.9%) alloc::boxed::Box<T,A>::new_uninit_in at alloc/src/boxed.rs
                                            │               │   │                           └── 780 KiB (28.7% → 22.9%) alloc::boxed::Box<T,A>::try_new_uninit_in
                                            │               │   │                               └── 780 KiB (28.7% → 22.9%) <alloc::alloc::Global as core::alloc::Allocator>::allocate at alloc/src/alloc.rs
                                            │               │   └── … 155 KiB (5.7% → 4.5%) <serde_json::de::MapKey<R> as serde_core::de::Deserializer>::deserialize_any at serde_json-1.0.141/src/de.rs
                                            │               └── … 41.9 KiB (1.5% → 1.2%) <alloc::alloc::Global as core::alloc::Allocator>::allocate at alloc/src/alloc.rs
                                            └── … 692 KiB → 1.35 MiB (25.5% → 40.6%) alloc::raw_vec::RawVecInner<A>::reserve at src/raw_vec/mod.rs
                                                └── 692 KiB → 1.35 MiB (25.5% → 40.6%) alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle
                                                    └── 692 KiB → 1.35 MiB (25.5% → 40.6%) alloc::raw_vec::RawVecInner<A>::grow_amortized
                                                        └── 692 KiB → 1.35 MiB (25.5% → 40.6%) alloc::raw_vec::RawVecInner<A>::finish_grow
                                                            └── 692 KiB → 1.35 MiB (25.5% → 40.6%, self 86.8% → 89.5% globally) <alloc::alloc::Global as core::alloc::Allocator>::allocate at alloc/src/alloc.rs
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes held at peak memory within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

##### Standard library

| Change |    Delta |             % |               Size |        Blocks | Function                                                     | Location             |
| -----: | -------: | ------------: | -----------------: | ------------: | ------------------------------------------------------------ | -------------------- |
| +29.5% | +695 KiB | 86.8% → 89.5% | 2.3 MiB → 2.98 MiB | 2,978 → 3,078 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` | `alloc/src/alloc.rs` |

#### Lines

Lines with the largest change in contribution to each function's self size.

##### `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`)

| Change |    Delta |      % |               Size |        Blocks | Location                 |
| -----: | -------: | -----: | -----------------: | ------------: | ------------------------ |
| +29.5% | +695 KiB | 100.0% | 2.3 MiB → 2.98 MiB | 2,978 → 3,078 | `alloc/src/alloc.rs:429` |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`)

| Change |    Delta |             % |              Size |    Blocks | Caller                                        | Location             |
| -----: | -------: | ------------: | ----------------: | --------: | --------------------------------------------- | -------------------- |
| +94.3% | +695 KiB | 31.3% → 46.9% | 737 KiB → 1.4 MiB | 405 → 505 | `alloc::raw_vec::RawVecInner<A>::finish_grow` | `src/raw_vec/mod.rs` |

### Total size

Every value includes callees.

#### Regressions

Functions with the largest increase in bytes held at peak memory within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |    Delta |             % |                Size |          Blocks | Function                                                                                                    | Location                                  |
| ------: | -------: | ------------: | ------------------: | --------------: | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
|  +29.5% | +695 KiB | 86.8% → 89.5% |  2.3 MiB → 2.98 MiB |   2,978 → 3,078 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate`                                                | `alloc/src/alloc.rs`                      |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `<std::sys::sync::once::queue::Once>::call`                                                                 | `<unknown>`                               |
|  +94.3% | +695 KiB | 27.1% → 42.0% |   737 KiB → 1.4 MiB |       405 → 505 | `alloc::raw_vec::RawVecInner<A>::finish_grow`                                                               | `src/raw_vec/mod.rs`                      |
|  +94.3% | +695 KiB | 27.1% → 42.0% |   737 KiB → 1.4 MiB |       405 → 505 | `alloc::raw_vec::RawVecInner<A>::grow_amortized`                                                            | `src/raw_vec/mod.rs`                      |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `json_dhat::main`                                                                                           | `profiler-md-rust-profile/src/profile.rs` |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `json_dhat::main::{{closure}}`                                                                              | `profiler-md-rust-profile/src/profile.rs` |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `json_dhat::split_statuses`                                                                                 | `profiler-md-rust-profile/src/profile.rs` |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once::Once::call_once_force`                                                                    | `src/sync/once.rs`                        |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once::Once::call_once_force::{{closure}}`                                                       | `src/sync/once.rs`                        |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::get_or_init`                                                            | `src/sync/once_lock.rs`                   |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}`                                               | `src/sync/once_lock.rs`                   |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::get_or_try_init`                                                        | `src/sync/once_lock.rs`                   |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::initialize`                                                             | `src/sync/once_lock.rs`                   |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}`                                                | `src/sync/once_lock.rs`                   |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map`                     | `serde_json-1.0.141/src/ser.rs`           |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` | `src/vec/spec_extend.rs`                  |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `alloc::raw_vec::RawVec<T,A>::reserve`                                                                      | `src/raw_vec/mod.rs`                      |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve`                                                                   | `src/raw_vec/mod.rs`                      |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle`                                            | `src/raw_vec/mod.rs`                      |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `alloc::vec::Vec<T,A>::append_elements`                                                                     | `src/vec/mod.rs`                          |

##### Standard library

|  Change |    Delta |             % |                Size |          Blocks | Function                                                                                                    | Location                 |
| ------: | -------: | ------------: | ------------------: | --------------: | ----------------------------------------------------------------------------------------------------------- | ------------------------ |
|  +29.5% | +695 KiB | 86.8% → 89.5% |  2.3 MiB → 2.98 MiB |   2,978 → 3,078 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate`                                                | `alloc/src/alloc.rs`     |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `<std::sys::sync::once::queue::Once>::call`                                                                 | `<unknown>`              |
|  +94.3% | +695 KiB | 27.1% → 42.0% |   737 KiB → 1.4 MiB |       405 → 505 | `alloc::raw_vec::RawVecInner<A>::finish_grow`                                                               | `src/raw_vec/mod.rs`     |
|  +94.3% | +695 KiB | 27.1% → 42.0% |   737 KiB → 1.4 MiB |       405 → 505 | `alloc::raw_vec::RawVecInner<A>::grow_amortized`                                                            | `src/raw_vec/mod.rs`     |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once::Once::call_once_force`                                                                    | `src/sync/once.rs`       |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once::Once::call_once_force::{{closure}}`                                                       | `src/sync/once.rs`       |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::get_or_init`                                                            | `src/sync/once_lock.rs`  |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}`                                               | `src/sync/once_lock.rs`  |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::get_or_try_init`                                                        | `src/sync/once_lock.rs`  |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::initialize`                                                             | `src/sync/once_lock.rs`  |
|  +25.6% | +695 KiB |        100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}`                                                | `src/sync/once_lock.rs`  |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` | `src/vec/spec_extend.rs` |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `alloc::raw_vec::RawVec<T,A>::reserve`                                                                      | `src/raw_vec/mod.rs`     |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve`                                                                   | `src/raw_vec/mod.rs`     |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle`                                            | `src/raw_vec/mod.rs`     |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `alloc::vec::Vec<T,A>::append_elements`                                                                     | `src/vec/mod.rs`         |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `alloc::vec::Vec<T,A>::extend_from_slice`                                                                   | `src/vec/mod.rs`         |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `alloc::vec::Vec<T,A>::reserve`                                                                             | `src/vec/mod.rs`         |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `std::io::impls::<impl std::io::Write for &mut W>::write_all`                                               | `src/io/impls.rs`        |
| +100.0% | +692 KiB | 25.5% → 40.6% |  692 KiB → 1.35 MiB |       100 → 200 | `std::io::impls::<impl std::io::Write for alloc::vec::Vec<u8,A>>::write_all`                                | `src/io/impls.rs`        |

##### Third-party

|  Change |    Delta |             % |               Size |    Blocks | Function                                                                                | Location                        |
| ------: | -------: | ------------: | -----------------: | --------: | --------------------------------------------------------------------------------------- | ------------------------------- |
| +100.0% | +692 KiB | 25.5% → 40.6% | 692 KiB → 1.35 MiB | 100 → 200 | `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map` | `serde_json-1.0.141/src/ser.rs` |
| +100.0% | +692 KiB | 25.5% → 40.6% | 692 KiB → 1.35 MiB | 100 → 200 | `serde_json::ser::Formatter::begin_object`                                              | `serde_json-1.0.141/src/ser.rs` |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`)

| Change |    Delta |             % |              Size |    Blocks | Caller                                        | Location             |
| -----: | -------: | ------------: | ----------------: | --------: | --------------------------------------------- | -------------------- |
| +94.3% | +695 KiB | 31.3% → 46.9% | 737 KiB → 1.4 MiB | 405 → 505 | `alloc::raw_vec::RawVecInner<A>::finish_grow` | `src/raw_vec/mod.rs` |

##### `<std::sys::sync::once::queue::Once>::call` (`<unknown>`)

| Change |    Delta |      % |                Size |          Blocks | Caller                                   | Location           |
| -----: | -------: | -----: | ------------------: | --------------: | ---------------------------------------- | ------------------ |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once::Once::call_once_force` | `src/sync/once.rs` |

##### `alloc::raw_vec::RawVecInner<A>::finish_grow` (`src/raw_vec/mod.rs`)

| Change |    Delta |      % |              Size |    Blocks | Caller                                           | Location             |
| -----: | -------: | -----: | ----------------: | --------: | ------------------------------------------------ | -------------------- |
| +94.3% | +695 KiB | 100.0% | 737 KiB → 1.4 MiB | 405 → 505 | `alloc::raw_vec::RawVecInner<A>::grow_amortized` | `src/raw_vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::grow_amortized` (`src/raw_vec/mod.rs`)

|  Change |    Delta |             % |                Size |    Blocks | Caller                                                           | Location             |
| ------: | -------: | ------------: | ------------------: | --------: | ---------------------------------------------------------------- | -------------------- |
| +100.0% | +692 KiB | 93.9% → 96.7% |  692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` | `src/raw_vec/mod.rs` |
|   +6.7% |   +3 KiB |   6.1% → 3.3% | 44.9 KiB → 47.9 KiB |       305 | `alloc::raw_vec::RawVecInner<A>::grow_one`                       | `src/raw_vec/mod.rs` |

##### `json_dhat::main::{{closure}}` (`profiler-md-rust-profile/src/profile.rs`)

| Change |    Delta |      % |                Size |          Blocks | Caller                                                        | Location                |
| -----: | -------: | -----: | ------------------: | --------------: | ------------------------------------------------------------- | ----------------------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` | `src/sync/once_lock.rs` |

##### `json_dhat::split_statuses` (`profiler-md-rust-profile/src/profile.rs`)

| Change |    Delta |      % |                Size |          Blocks | Caller                         | Location                                  |
| -----: | -------: | -----: | ------------------: | --------------: | ------------------------------ | ----------------------------------------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `json_dhat::main::{{closure}}` | `profiler-md-rust-profile/src/profile.rs` |

##### `std::sync::once::Once::call_once_force` (`src/sync/once.rs`)

| Change |    Delta |      % |                Size |          Blocks | Caller                                          | Location                |
| -----: | -------: | -----: | ------------------: | --------------: | ----------------------------------------------- | ----------------------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::initialize` | `src/sync/once_lock.rs` |

##### `std::sync::once::Once::call_once_force::{{closure}}` (`src/sync/once.rs`)

| Change |    Delta |      % |                Size |          Blocks | Caller                                      | Location    |
| -----: | -------: | -----: | ------------------: | --------------: | ------------------------------------------- | ----------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `<std::sys::sync::once::queue::Once>::call` | `<unknown>` |

##### `std::sync::once_lock::OnceLock<T>::get_or_init` (`src/sync/once_lock.rs`)

| Change |    Delta |      % |                Size |          Blocks | Caller            | Location                                  |
| -----: | -------: | -----: | ------------------: | --------------: | ----------------- | ----------------------------------------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `json_dhat::main` | `profiler-md-rust-profile/src/profile.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` (`src/sync/once_lock.rs`)

| Change |    Delta |      % |                Size |          Blocks | Caller                                                       | Location                |
| -----: | -------: | -----: | ------------------: | --------------: | ------------------------------------------------------------ | ----------------------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_try_init` (`src/sync/once_lock.rs`)

| Change |    Delta |      % |                Size |          Blocks | Caller                                           | Location                |
| -----: | -------: | -----: | ------------------: | --------------: | ------------------------------------------------ | ----------------------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::get_or_init` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::initialize` (`src/sync/once_lock.rs`)

| Change |    Delta |      % |                Size |          Blocks | Caller                                               | Location                |
| -----: | -------: | -----: | ------------------: | --------------: | ---------------------------------------------------- | ----------------------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::get_or_try_init` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` (`src/sync/once_lock.rs`)

| Change |    Delta |      % |                Size |          Blocks | Caller                                                | Location           |
| -----: | -------: | -----: | ------------------: | --------------: | ----------------------------------------------------- | ------------------ |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once::Once::call_once_force::{{closure}}` | `src/sync/once.rs` |

##### `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map` (`serde_json-1.0.141/src/ser.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                                                                              | Location           |
| ------: | -------: | -----: | -----------------: | --------: | --------------------------------------------------------------------------------------------------- | ------------------ |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `serde_json::value::ser::<impl serde_core::ser::Serialize for serde_json::value::Value>::serialize` | `src/value/ser.rs` |

##### `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` (`src/vec/spec_extend.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                    | Location         |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------- | ---------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::extend_from_slice` | `src/vec/mod.rs` |

##### `alloc::raw_vec::RawVec<T,A>::reserve` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                          | Location         |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------- | ---------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::reserve` | `src/vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::reserve` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                 | Location             |
| ------: | -------: | -----: | -----------------: | --------: | -------------------------------------- | -------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVec<T,A>::reserve` | `src/raw_vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                    | Location             |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------- | -------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve` | `src/raw_vec/mod.rs` |

##### `alloc::vec::Vec<T,A>::append_elements` (`src/vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                                                                                      | Location                 |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------------------------------------------------------------------------- | ------------------------ |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` | `src/vec/spec_extend.rs` |

##### `alloc::vec::Vec<T,A>::extend_from_slice` (`src/vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                                                       | Location          |
| ------: | -------: | -----: | -----------------: | --------: | ---------------------------------------------------------------------------- | ----------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `std::io::impls::<impl std::io::Write for alloc::vec::Vec<u8,A>>::write_all` | `src/io/impls.rs` |

##### `alloc::vec::Vec<T,A>::reserve` (`src/vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                  | Location         |
| ------: | -------: | -----: | -----------------: | --------: | --------------------------------------- | ---------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::append_elements` | `src/vec/mod.rs` |

##### `std::io::impls::<impl std::io::Write for &mut W>::write_all` (`src/io/impls.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                     | Location                        |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------ | ------------------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `serde_json::ser::Formatter::begin_object` | `serde_json-1.0.141/src/ser.rs` |

##### `std::io::impls::<impl std::io::Write for alloc::vec::Vec<u8,A>>::write_all` (`src/io/impls.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                                        | Location          |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------------------------- | ----------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `std::io::impls::<impl std::io::Write for &mut W>::write_all` | `src/io/impls.rs` |

##### `serde_json::ser::Formatter::begin_object` (`serde_json-1.0.141/src/ser.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                                                                  | Location                        |
| ------: | -------: | -----: | -----------------: | --------: | --------------------------------------------------------------------------------------- | ------------------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map` | `serde_json-1.0.141/src/ser.rs` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<std::sys::sync::once::queue::Once>::call` (`<unknown>`)

| Change |    Delta |      % |                Size |          Blocks | Callee                                                | Location           |
| -----: | -------: | -----: | ------------------: | --------------: | ----------------------------------------------------- | ------------------ |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once::Once::call_once_force::{{closure}}` | `src/sync/once.rs` |

##### `alloc::raw_vec::RawVecInner<A>::finish_grow` (`src/raw_vec/mod.rs`)

| Change |    Delta |      % |              Size |    Blocks | Callee                                                       | Location             |
| -----: | -------: | -----: | ----------------: | --------: | ------------------------------------------------------------ | -------------------- |
| +94.3% | +695 KiB | 100.0% | 737 KiB → 1.4 MiB | 405 → 505 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` | `alloc/src/alloc.rs` |

##### `alloc::raw_vec::RawVecInner<A>::grow_amortized` (`src/raw_vec/mod.rs`)

| Change |    Delta |      % |              Size |    Blocks | Callee                                        | Location             |
| -----: | -------: | -----: | ----------------: | --------: | --------------------------------------------- | -------------------- |
| +94.3% | +695 KiB | 100.0% | 737 KiB → 1.4 MiB | 405 → 505 | `alloc::raw_vec::RawVecInner<A>::finish_grow` | `src/raw_vec/mod.rs` |

##### `json_dhat::main` (`profiler-md-rust-profile/src/profile.rs`)

| Change |    Delta |      % |                Size |          Blocks | Callee                                           | Location                |
| -----: | -------: | -----: | ------------------: | --------------: | ------------------------------------------------ | ----------------------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::get_or_init` | `src/sync/once_lock.rs` |

##### `json_dhat::main::{{closure}}` (`profiler-md-rust-profile/src/profile.rs`)

| Change |    Delta |      % |                Size |          Blocks | Callee                      | Location                                  |
| -----: | -------: | -----: | ------------------: | --------------: | --------------------------- | ----------------------------------------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `json_dhat::split_statuses` | `profiler-md-rust-profile/src/profile.rs` |

##### `json_dhat::split_statuses` (`profiler-md-rust-profile/src/profile.rs`)

|  Change |    Delta |             % |               Size |    Blocks | Callee                                                                                              | Location           |
| ------: | -------: | ------------: | -----------------: | --------: | --------------------------------------------------------------------------------------------------- | ------------------ |
| +100.0% | +692 KiB | 25.5% → 40.6% | 692 KiB → 1.35 MiB | 100 → 200 | `serde_json::value::ser::<impl serde_core::ser::Serialize for serde_json::value::Value>::serialize` | `src/value/ser.rs` |
| +100.0% |   +3 KiB |   0.1% → 0.2% |      3 KiB → 6 KiB |         1 | `alloc::vec::Vec<T,A>::push`                                                                        | `src/vec/mod.rs`   |

##### `std::sync::once::Once::call_once_force` (`src/sync/once.rs`)

| Change |    Delta |      % |                Size |          Blocks | Callee                                      | Location    |
| -----: | -------: | -----: | ------------------: | --------------: | ------------------------------------------- | ----------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `<std::sys::sync::once::queue::Once>::call` | `<unknown>` |

##### `std::sync::once::Once::call_once_force::{{closure}}` (`src/sync/once.rs`)

| Change |    Delta |      % |                Size |          Blocks | Callee                                                       | Location                |
| -----: | -------: | -----: | ------------------: | --------------: | ------------------------------------------------------------ | ----------------------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_init` (`src/sync/once_lock.rs`)

| Change |    Delta |      % |                Size |          Blocks | Callee                                               | Location                |
| -----: | -------: | -----: | ------------------: | --------------: | ---------------------------------------------------- | ----------------------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::get_or_try_init` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` (`src/sync/once_lock.rs`)

| Change |    Delta |      % |                Size |          Blocks | Callee                         | Location                                  |
| -----: | -------: | -----: | ------------------: | --------------: | ------------------------------ | ----------------------------------------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `json_dhat::main::{{closure}}` | `profiler-md-rust-profile/src/profile.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_try_init` (`src/sync/once_lock.rs`)

| Change |    Delta |      % |                Size |          Blocks | Callee                                          | Location                |
| -----: | -------: | -----: | ------------------: | --------------: | ----------------------------------------------- | ----------------------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::initialize` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::initialize` (`src/sync/once_lock.rs`)

| Change |    Delta |      % |                Size |          Blocks | Callee                                   | Location           |
| -----: | -------: | -----: | ------------------: | --------------: | ---------------------------------------- | ------------------ |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once::Once::call_once_force` | `src/sync/once.rs` |

##### `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` (`src/sync/once_lock.rs`)

| Change |    Delta |      % |                Size |          Blocks | Callee                                                        | Location                |
| -----: | -------: | -----: | ------------------: | --------------: | ------------------------------------------------------------- | ----------------------- |
| +25.6% | +695 KiB | 100.0% | 2.65 MiB → 3.33 MiB | 20,934 → 21,034 | `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` | `src/sync/once_lock.rs` |

##### `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map` (`serde_json-1.0.141/src/ser.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                     | Location                        |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------ | ------------------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `serde_json::ser::Formatter::begin_object` | `serde_json-1.0.141/src/ser.rs` |

##### `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` (`src/vec/spec_extend.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                  | Location         |
| ------: | -------: | -----: | -----------------: | --------: | --------------------------------------- | ---------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::append_elements` | `src/vec/mod.rs` |

##### `alloc::raw_vec::RawVec<T,A>::reserve` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                    | Location             |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------- | -------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve` | `src/raw_vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::reserve` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                                           | Location             |
| ------: | -------: | -----: | -----------------: | --------: | ---------------------------------------------------------------- | -------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` | `src/raw_vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                           | Location             |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------------ | -------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVecInner<A>::grow_amortized` | `src/raw_vec/mod.rs` |

##### `alloc::vec::Vec<T,A>::append_elements` (`src/vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                          | Location         |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------- | ---------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::reserve` | `src/vec/mod.rs` |

##### `alloc::vec::Vec<T,A>::extend_from_slice` (`src/vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                                                                                      | Location                 |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------------------------------------------------------------------------- | ------------------------ |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` | `src/vec/spec_extend.rs` |

##### `alloc::vec::Vec<T,A>::reserve` (`src/vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                 | Location             |
| ------: | -------: | -----: | -----------------: | --------: | -------------------------------------- | -------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVec<T,A>::reserve` | `src/raw_vec/mod.rs` |

##### `std::io::impls::<impl std::io::Write for &mut W>::write_all` (`src/io/impls.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                                                       | Location          |
| ------: | -------: | -----: | -----------------: | --------: | ---------------------------------------------------------------------------- | ----------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `std::io::impls::<impl std::io::Write for alloc::vec::Vec<u8,A>>::write_all` | `src/io/impls.rs` |

##### `std::io::impls::<impl std::io::Write for alloc::vec::Vec<u8,A>>::write_all` (`src/io/impls.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                    | Location         |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------- | ---------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::extend_from_slice` | `src/vec/mod.rs` |

##### `serde_json::ser::Formatter::begin_object` (`serde_json-1.0.141/src/ser.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                                        | Location          |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------------------------- | ----------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `std::io::impls::<impl std::io::Write for &mut W>::write_all` | `src/io/impls.rs` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes held at peak memory in their leaf frame.

Common call stack: `json_dhat::split_statuses` (`profiler-md-rust-profile/src/profile.rs`) ← `json_dhat::main::{{closure}}` ← `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` (`src/sync/once_lock.rs`) ← `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` ← `std::sync::once::Once::call_once_force::{{closure}}` (`src/sync/once.rs`) ← `<std::sys::sync::once::queue::Once>::call` ← `std::sync::once::Once::call_once_force` (`src/sync/once.rs`) ← `std::sync::once_lock::OnceLock<T>::initialize` (`src/sync/once_lock.rs`) ← `std::sync::once_lock::OnceLock<T>::get_or_try_init` ← `std::sync::once_lock::OnceLock<T>::get_or_init` ← `json_dhat::main` (`profiler-md-rust-profile/src/profile.rs`)

|  Change |    Delta |             % |               Size |    Blocks | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------: | -------: | ------------: | -----------------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +100.0% | +692 KiB | 25.5% → 40.6% | 692 KiB → 1.35 MiB | 100 → 200 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::raw_vec::RawVecInner<A>::finish_grow` (`src/raw_vec/mod.rs`) ← `alloc::raw_vec::RawVecInner<A>::grow_amortized` ← `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` ← `alloc::raw_vec::RawVecInner<A>::reserve` ← `alloc::raw_vec::RawVec<T,A>::reserve` ← `alloc::vec::Vec<T,A>::reserve` (`src/vec/mod.rs`) ← `alloc::vec::Vec<T,A>::append_elements` ← `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` (`src/vec/spec_extend.rs`) ← `alloc::vec::Vec<T,A>::extend_from_slice` (`src/vec/mod.rs`) ← `std::io::impls::<impl std::io::Write for alloc::vec::Vec<u8,A>>::write_all` (`src/io/impls.rs`) ← `std::io::impls::<impl std::io::Write for &mut W>::write_all` ← `serde_json::ser::Formatter::begin_object` (`serde_json-1.0.141/src/ser.rs`) ← `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map` ← `serde_json::value::ser::<impl serde_core::ser::Serialize for serde_json::value::Value>::serialize` (`src/value/ser.rs`) |
| +100.0% |   +3 KiB |   0.1% → 0.2% |      3 KiB → 6 KiB |         1 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::raw_vec::RawVecInner<A>::finish_grow` (`src/raw_vec/mod.rs`) ← `alloc::raw_vec::RawVecInner<A>::grow_amortized` ← `alloc::raw_vec::RawVecInner<A>::grow_one` ← `alloc::raw_vec::RawVec<T,A>::grow_one` ← `alloc::vec::Vec<T,A>::push_mut` (`src/vec/mod.rs`) ← `alloc::vec::Vec<T,A>::push`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

# Leaked memory profile diff

Leaked 695 KiB → 1.36 MiB (+695 KiB, +100.0%) over 101 → 201 blocks (6.88 KiB → 6.92 KiB per block) in an 851.7ms → 1.01s recording.

| Category         |  Change |    Delta |      % |               Size |    Blocks |
| ---------------- | ------: | -------: | -----: | -----------------: | --------: |
| Standard library | +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 |

## Call tree

Call paths to the hottest and most changed functions.

```
└── 695 KiB → 1.36 MiB (100.0%) json_dhat::main at profiler-md-rust-profile/src/profile.rs
    └── 695 KiB → 1.36 MiB (100.0%) std::sync::once_lock::OnceLock<T>::get_or_init at src/sync/once_lock.rs
        └── 695 KiB → 1.36 MiB (100.0%) std::sync::once_lock::OnceLock<T>::get_or_try_init
            └── 695 KiB → 1.36 MiB (100.0%) std::sync::once_lock::OnceLock<T>::initialize
                └── 695 KiB → 1.36 MiB (100.0%) std::sync::once::Once::call_once_force at src/sync/once.rs
                    └── 695 KiB → 1.36 MiB (100.0%) <std::sys::sync::once::queue::Once>::call
                        └── 695 KiB → 1.36 MiB (100.0%) std::sync::once::Once::call_once_force::{{closure}} at src/sync/once.rs
                            └── 695 KiB → 1.36 MiB (100.0%) std::sync::once_lock::OnceLock<T>::initialize::{{closure}} at src/sync/once_lock.rs
                                └── 695 KiB → 1.36 MiB (100.0%) std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}
                                    └── 695 KiB → 1.36 MiB (100.0%) json_dhat::main::{{closure}} at profiler-md-rust-profile/src/profile.rs
                                        └── 695 KiB → 1.36 MiB (100.0%) json_dhat::split_statuses
                                            └── 692 KiB → 1.35 MiB (99.6%) serde_json::value::ser::<impl serde_core::ser::Serialize for serde_json::value::Value>::serialize at src/value/ser.rs
                                                └── 692 KiB → 1.35 MiB (99.6%) <&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map at serde_json-1.0.141/src/ser.rs
                                                    └── 692 KiB → 1.35 MiB (99.6%) serde_json::ser::Formatter::begin_object
                                                        └── 692 KiB → 1.35 MiB (99.6%) std::io::impls::<impl std::io::Write for &mut W>::write_all at src/io/impls.rs
                                                            └── 692 KiB → 1.35 MiB (99.6%) std::io::impls::<impl std::io::Write for alloc::vec::Vec<u8,A>>::write_all
                                                                └── 692 KiB → 1.35 MiB (99.6%) alloc::vec::Vec<T,A>::extend_from_slice at src/vec/mod.rs
                                                                    └── 692 KiB → 1.35 MiB (99.6%) <alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend at src/vec/spec_extend.rs
                                                                        └── 692 KiB → 1.35 MiB (99.6%) alloc::vec::Vec<T,A>::append_elements at src/vec/mod.rs
                                                                            └── 692 KiB → 1.35 MiB (99.6%) alloc::vec::Vec<T,A>::reserve
                                                                                └── 692 KiB → 1.35 MiB (99.6%) alloc::raw_vec::RawVec<T,A>::reserve at src/raw_vec/mod.rs
                                                                                    └── 692 KiB → 1.35 MiB (99.6%) alloc::raw_vec::RawVecInner<A>::reserve
                                                                                        └── 692 KiB → 1.35 MiB (99.6%) alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle
                                                                                            └── 692 KiB → 1.35 MiB (99.6%) alloc::raw_vec::RawVecInner<A>::grow_amortized
                                                                                                └── 692 KiB → 1.35 MiB (99.6%) alloc::raw_vec::RawVecInner<A>::finish_grow
                                                                                                    └── 692 KiB → 1.35 MiB (99.6%) <alloc::alloc::Global as core::alloc::Allocator>::allocate at alloc/src/alloc.rs
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes never freed within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

##### Standard library

|  Change |    Delta |      % |               Size |    Blocks | Function                                                     | Location             |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------------------------ | -------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` | `alloc/src/alloc.rs` |

#### Lines

Lines with the largest change in contribution to each function's self size.

##### `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Location                 |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------ |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `alloc/src/alloc.rs:429` |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                        | Location             |
| ------: | -------: | -----: | -----------------: | --------: | --------------------------------------------- | -------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `alloc::raw_vec::RawVecInner<A>::finish_grow` | `src/raw_vec/mod.rs` |

### Total size

Every value includes callees.

#### Regressions

Functions with the largest increase in bytes never freed within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |    Delta |      % |               Size |    Blocks | Function                                                                                                    | Location                                  |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate`                                                | `alloc/src/alloc.rs`                      |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `<std::sys::sync::once::queue::Once>::call`                                                                 | `<unknown>`                               |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `alloc::raw_vec::RawVecInner<A>::finish_grow`                                                               | `src/raw_vec/mod.rs`                      |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `alloc::raw_vec::RawVecInner<A>::grow_amortized`                                                            | `src/raw_vec/mod.rs`                      |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `json_dhat::main`                                                                                           | `profiler-md-rust-profile/src/profile.rs` |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `json_dhat::main::{{closure}}`                                                                              | `profiler-md-rust-profile/src/profile.rs` |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `json_dhat::split_statuses`                                                                                 | `profiler-md-rust-profile/src/profile.rs` |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once::Once::call_once_force`                                                                    | `src/sync/once.rs`                        |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once::Once::call_once_force::{{closure}}`                                                       | `src/sync/once.rs`                        |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::get_or_init`                                                            | `src/sync/once_lock.rs`                   |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}`                                               | `src/sync/once_lock.rs`                   |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::get_or_try_init`                                                        | `src/sync/once_lock.rs`                   |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::initialize`                                                             | `src/sync/once_lock.rs`                   |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}`                                                | `src/sync/once_lock.rs`                   |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map`                     | `serde_json-1.0.141/src/ser.rs`           |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` | `src/vec/spec_extend.rs`                  |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVec<T,A>::reserve`                                                                      | `src/raw_vec/mod.rs`                      |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve`                                                                   | `src/raw_vec/mod.rs`                      |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle`                                            | `src/raw_vec/mod.rs`                      |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::append_elements`                                                                     | `src/vec/mod.rs`                          |

##### Standard library

|  Change |    Delta |      % |               Size |    Blocks | Function                                                                                                    | Location                 |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------------------------------------------------------------------------- | ------------------------ |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate`                                                | `alloc/src/alloc.rs`     |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `<std::sys::sync::once::queue::Once>::call`                                                                 | `<unknown>`              |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `alloc::raw_vec::RawVecInner<A>::finish_grow`                                                               | `src/raw_vec/mod.rs`     |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `alloc::raw_vec::RawVecInner<A>::grow_amortized`                                                            | `src/raw_vec/mod.rs`     |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once::Once::call_once_force`                                                                    | `src/sync/once.rs`       |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once::Once::call_once_force::{{closure}}`                                                       | `src/sync/once.rs`       |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::get_or_init`                                                            | `src/sync/once_lock.rs`  |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}`                                               | `src/sync/once_lock.rs`  |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::get_or_try_init`                                                        | `src/sync/once_lock.rs`  |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::initialize`                                                             | `src/sync/once_lock.rs`  |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}`                                                | `src/sync/once_lock.rs`  |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` | `src/vec/spec_extend.rs` |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVec<T,A>::reserve`                                                                      | `src/raw_vec/mod.rs`     |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve`                                                                   | `src/raw_vec/mod.rs`     |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle`                                            | `src/raw_vec/mod.rs`     |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::append_elements`                                                                     | `src/vec/mod.rs`         |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::extend_from_slice`                                                                   | `src/vec/mod.rs`         |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::reserve`                                                                             | `src/vec/mod.rs`         |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `std::io::impls::<impl std::io::Write for &mut W>::write_all`                                               | `src/io/impls.rs`        |
| +100.0% | +692 KiB |  99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `std::io::impls::<impl std::io::Write for alloc::vec::Vec<u8,A>>::write_all`                                | `src/io/impls.rs`        |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                        | Location             |
| ------: | -------: | -----: | -----------------: | --------: | --------------------------------------------- | -------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `alloc::raw_vec::RawVecInner<A>::finish_grow` | `src/raw_vec/mod.rs` |

##### `<std::sys::sync::once::queue::Once>::call` (`<unknown>`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                   | Location           |
| ------: | -------: | -----: | -----------------: | --------: | ---------------------------------------- | ------------------ |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once::Once::call_once_force` | `src/sync/once.rs` |

##### `alloc::raw_vec::RawVecInner<A>::finish_grow` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                           | Location             |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------------ | -------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `alloc::raw_vec::RawVecInner<A>::grow_amortized` | `src/raw_vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::grow_amortized` (`src/raw_vec/mod.rs`)

|  Change |    Delta |     % |               Size |    Blocks | Caller                                                           | Location             |
| ------: | -------: | ----: | -----------------: | --------: | ---------------------------------------------------------------- | -------------------- |
| +100.0% | +692 KiB | 99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` | `src/raw_vec/mod.rs` |
| +100.0% |   +3 KiB |  0.4% |      3 KiB → 6 KiB |         1 | `alloc::raw_vec::RawVecInner<A>::grow_one`                       | `src/raw_vec/mod.rs` |

##### `json_dhat::main::{{closure}}` (`profiler-md-rust-profile/src/profile.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                                        | Location                |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------------------------- | ----------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` | `src/sync/once_lock.rs` |

##### `json_dhat::split_statuses` (`profiler-md-rust-profile/src/profile.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                         | Location                                  |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------ | ----------------------------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `json_dhat::main::{{closure}}` | `profiler-md-rust-profile/src/profile.rs` |

##### `std::sync::once::Once::call_once_force` (`src/sync/once.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                          | Location                |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------------- | ----------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::initialize` | `src/sync/once_lock.rs` |

##### `std::sync::once::Once::call_once_force::{{closure}}` (`src/sync/once.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                      | Location    |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------- | ----------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `<std::sys::sync::once::queue::Once>::call` | `<unknown>` |

##### `std::sync::once_lock::OnceLock<T>::get_or_init` (`src/sync/once_lock.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller            | Location                                  |
| ------: | -------: | -----: | -----------------: | --------: | ----------------- | ----------------------------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `json_dhat::main` | `profiler-md-rust-profile/src/profile.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` (`src/sync/once_lock.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                                       | Location                |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------------------------ | ----------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_try_init` (`src/sync/once_lock.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                           | Location                |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------------ | ----------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::get_or_init` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::initialize` (`src/sync/once_lock.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                               | Location                |
| ------: | -------: | -----: | -----------------: | --------: | ---------------------------------------------------- | ----------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::get_or_try_init` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` (`src/sync/once_lock.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                                | Location           |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------------------- | ------------------ |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once::Once::call_once_force::{{closure}}` | `src/sync/once.rs` |

##### `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map` (`serde_json-1.0.141/src/ser.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                                                                              | Location           |
| ------: | -------: | -----: | -----------------: | --------: | --------------------------------------------------------------------------------------------------- | ------------------ |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `serde_json::value::ser::<impl serde_core::ser::Serialize for serde_json::value::Value>::serialize` | `src/value/ser.rs` |

##### `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` (`src/vec/spec_extend.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                    | Location         |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------- | ---------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::extend_from_slice` | `src/vec/mod.rs` |

##### `alloc::raw_vec::RawVec<T,A>::reserve` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                          | Location         |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------- | ---------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::reserve` | `src/vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::reserve` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                 | Location             |
| ------: | -------: | -----: | -----------------: | --------: | -------------------------------------- | -------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVec<T,A>::reserve` | `src/raw_vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                    | Location             |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------- | -------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve` | `src/raw_vec/mod.rs` |

##### `alloc::vec::Vec<T,A>::append_elements` (`src/vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                                                                                      | Location                 |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------------------------------------------------------------------------- | ------------------------ |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` | `src/vec/spec_extend.rs` |

##### `alloc::vec::Vec<T,A>::extend_from_slice` (`src/vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                                                       | Location          |
| ------: | -------: | -----: | -----------------: | --------: | ---------------------------------------------------------------------------- | ----------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `std::io::impls::<impl std::io::Write for alloc::vec::Vec<u8,A>>::write_all` | `src/io/impls.rs` |

##### `alloc::vec::Vec<T,A>::reserve` (`src/vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                  | Location         |
| ------: | -------: | -----: | -----------------: | --------: | --------------------------------------- | ---------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::append_elements` | `src/vec/mod.rs` |

##### `std::io::impls::<impl std::io::Write for &mut W>::write_all` (`src/io/impls.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                     | Location                        |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------ | ------------------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `serde_json::ser::Formatter::begin_object` | `serde_json-1.0.141/src/ser.rs` |

##### `std::io::impls::<impl std::io::Write for alloc::vec::Vec<u8,A>>::write_all` (`src/io/impls.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Caller                                                        | Location          |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------------------------- | ----------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `std::io::impls::<impl std::io::Write for &mut W>::write_all` | `src/io/impls.rs` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `<std::sys::sync::once::queue::Once>::call` (`<unknown>`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                                | Location           |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------------------- | ------------------ |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once::Once::call_once_force::{{closure}}` | `src/sync/once.rs` |

##### `alloc::raw_vec::RawVecInner<A>::finish_grow` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                                       | Location             |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------------------------ | -------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` | `alloc/src/alloc.rs` |

##### `alloc::raw_vec::RawVecInner<A>::grow_amortized` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                        | Location             |
| ------: | -------: | -----: | -----------------: | --------: | --------------------------------------------- | -------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `alloc::raw_vec::RawVecInner<A>::finish_grow` | `src/raw_vec/mod.rs` |

##### `json_dhat::main` (`profiler-md-rust-profile/src/profile.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                           | Location                |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------------ | ----------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::get_or_init` | `src/sync/once_lock.rs` |

##### `json_dhat::main::{{closure}}` (`profiler-md-rust-profile/src/profile.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                      | Location                                  |
| ------: | -------: | -----: | -----------------: | --------: | --------------------------- | ----------------------------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `json_dhat::split_statuses` | `profiler-md-rust-profile/src/profile.rs` |

##### `json_dhat::split_statuses` (`profiler-md-rust-profile/src/profile.rs`)

|  Change |    Delta |     % |               Size |    Blocks | Callee                                                                                              | Location           |
| ------: | -------: | ----: | -----------------: | --------: | --------------------------------------------------------------------------------------------------- | ------------------ |
| +100.0% | +692 KiB | 99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `serde_json::value::ser::<impl serde_core::ser::Serialize for serde_json::value::Value>::serialize` | `src/value/ser.rs` |
| +100.0% |   +3 KiB |  0.4% |      3 KiB → 6 KiB |         1 | `alloc::vec::Vec<T,A>::push`                                                                        | `src/vec/mod.rs`   |

##### `std::sync::once::Once::call_once_force` (`src/sync/once.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                      | Location    |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------- | ----------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `<std::sys::sync::once::queue::Once>::call` | `<unknown>` |

##### `std::sync::once::Once::call_once_force::{{closure}}` (`src/sync/once.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                                       | Location                |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------------------------ | ----------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_init` (`src/sync/once_lock.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                               | Location                |
| ------: | -------: | -----: | -----------------: | --------: | ---------------------------------------------------- | ----------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::get_or_try_init` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` (`src/sync/once_lock.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                         | Location                                  |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------ | ----------------------------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `json_dhat::main::{{closure}}` | `profiler-md-rust-profile/src/profile.rs` |

##### `std::sync::once_lock::OnceLock<T>::get_or_try_init` (`src/sync/once_lock.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                          | Location                |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------------- | ----------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::initialize` | `src/sync/once_lock.rs` |

##### `std::sync::once_lock::OnceLock<T>::initialize` (`src/sync/once_lock.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                   | Location           |
| ------: | -------: | -----: | -----------------: | --------: | ---------------------------------------- | ------------------ |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once::Once::call_once_force` | `src/sync/once.rs` |

##### `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` (`src/sync/once_lock.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                                        | Location                |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------------------------- | ----------------------- |
| +100.0% | +695 KiB | 100.0% | 695 KiB → 1.36 MiB | 101 → 201 | `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` | `src/sync/once_lock.rs` |

##### `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map` (`serde_json-1.0.141/src/ser.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                     | Location                        |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------ | ------------------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `serde_json::ser::Formatter::begin_object` | `serde_json-1.0.141/src/ser.rs` |

##### `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` (`src/vec/spec_extend.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                  | Location         |
| ------: | -------: | -----: | -----------------: | --------: | --------------------------------------- | ---------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::append_elements` | `src/vec/mod.rs` |

##### `alloc::raw_vec::RawVec<T,A>::reserve` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                    | Location             |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------- | -------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve` | `src/raw_vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::reserve` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                                           | Location             |
| ------: | -------: | -----: | -----------------: | --------: | ---------------------------------------------------------------- | -------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` | `src/raw_vec/mod.rs` |

##### `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` (`src/raw_vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                           | Location             |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------------------------ | -------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVecInner<A>::grow_amortized` | `src/raw_vec/mod.rs` |

##### `alloc::vec::Vec<T,A>::append_elements` (`src/vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                          | Location         |
| ------: | -------: | -----: | -----------------: | --------: | ------------------------------- | ---------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::reserve` | `src/vec/mod.rs` |

##### `alloc::vec::Vec<T,A>::extend_from_slice` (`src/vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                                                                                      | Location                 |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------------------------------------------------------------------------- | ------------------------ |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` | `src/vec/spec_extend.rs` |

##### `alloc::vec::Vec<T,A>::reserve` (`src/vec/mod.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                 | Location             |
| ------: | -------: | -----: | -----------------: | --------: | -------------------------------------- | -------------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::raw_vec::RawVec<T,A>::reserve` | `src/raw_vec/mod.rs` |

##### `std::io::impls::<impl std::io::Write for &mut W>::write_all` (`src/io/impls.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                                                       | Location          |
| ------: | -------: | -----: | -----------------: | --------: | ---------------------------------------------------------------------------- | ----------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `std::io::impls::<impl std::io::Write for alloc::vec::Vec<u8,A>>::write_all` | `src/io/impls.rs` |

##### `std::io::impls::<impl std::io::Write for alloc::vec::Vec<u8,A>>::write_all` (`src/io/impls.rs`)

|  Change |    Delta |      % |               Size |    Blocks | Callee                                    | Location         |
| ------: | -------: | -----: | -----------------: | --------: | ----------------------------------------- | ---------------- |
| +100.0% | +692 KiB | 100.0% | 692 KiB → 1.35 MiB | 100 → 200 | `alloc::vec::Vec<T,A>::extend_from_slice` | `src/vec/mod.rs` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes never freed in their leaf frame.

Common call stack: `json_dhat::split_statuses` (`profiler-md-rust-profile/src/profile.rs`) ← `json_dhat::main::{{closure}}` ← `std::sync::once_lock::OnceLock<T>::get_or_init::{{closure}}` (`src/sync/once_lock.rs`) ← `std::sync::once_lock::OnceLock<T>::initialize::{{closure}}` ← `std::sync::once::Once::call_once_force::{{closure}}` (`src/sync/once.rs`) ← `<std::sys::sync::once::queue::Once>::call` ← `std::sync::once::Once::call_once_force` (`src/sync/once.rs`) ← `std::sync::once_lock::OnceLock<T>::initialize` (`src/sync/once_lock.rs`) ← `std::sync::once_lock::OnceLock<T>::get_or_try_init` ← `std::sync::once_lock::OnceLock<T>::get_or_init` ← `json_dhat::main` (`profiler-md-rust-profile/src/profile.rs`)

|  Change |    Delta |     % |               Size |    Blocks | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------: | -------: | ----: | -----------------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +100.0% | +692 KiB | 99.6% | 692 KiB → 1.35 MiB | 100 → 200 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::raw_vec::RawVecInner<A>::finish_grow` (`src/raw_vec/mod.rs`) ← `alloc::raw_vec::RawVecInner<A>::grow_amortized` ← `alloc::raw_vec::RawVecInner<A>::reserve::do_reserve_and_handle` ← `alloc::raw_vec::RawVecInner<A>::reserve` ← `alloc::raw_vec::RawVec<T,A>::reserve` ← `alloc::vec::Vec<T,A>::reserve` (`src/vec/mod.rs`) ← `alloc::vec::Vec<T,A>::append_elements` ← `<alloc::vec::Vec<T,A> as alloc::vec::spec_extend::SpecExtend<&T,core::slice::iter::Iter<T>>>::spec_extend` (`src/vec/spec_extend.rs`) ← `alloc::vec::Vec<T,A>::extend_from_slice` (`src/vec/mod.rs`) ← `std::io::impls::<impl std::io::Write for alloc::vec::Vec<u8,A>>::write_all` (`src/io/impls.rs`) ← `std::io::impls::<impl std::io::Write for &mut W>::write_all` ← `serde_json::ser::Formatter::begin_object` (`serde_json-1.0.141/src/ser.rs`) ← `<&mut serde_json::ser::Serializer<W,F> as serde_core::ser::Serializer>::serialize_map` ← `serde_json::value::ser::<impl serde_core::ser::Serialize for serde_json::value::Value>::serialize` (`src/value/ser.rs`) |
| +100.0% |   +3 KiB |  0.4% |      3 KiB → 6 KiB |         1 | `<alloc::alloc::Global as core::alloc::Allocator>::allocate` (`alloc/src/alloc.rs`) ← `alloc::raw_vec::RawVecInner<A>::finish_grow` (`src/raw_vec/mod.rs`) ← `alloc::raw_vec::RawVecInner<A>::grow_amortized` ← `alloc::raw_vec::RawVecInner<A>::grow_one` ← `alloc::raw_vec::RawVec<T,A>::grow_one` ← `alloc::vec::Vec<T,A>::push_mut` (`src/vec/mod.rs`) ← `alloc::vec::Vec<T,A>::push`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
