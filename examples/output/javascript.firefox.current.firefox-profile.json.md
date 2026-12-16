# CPU and sampling profile

Spent 2.03s and collected 926 samples in a 5.33s recording (0.38 cores busy on average).

| Category          |     % |    Time | Samples |
| ----------------- | ----: | ------: | ------: |
| Third-party       | 64.1% |   1.30s |     561 |
| Native            | 20.1% | 407.3ms |     228 |
| JIT               |  6.4% | 129.5ms |      50 |
| Standard library  |  4.6% |  93.8ms |      45 |
| Garbage collector |  4.1% |  84.1ms |      31 |
| Compiler          |  0.5% |  10.2ms |       8 |
| Ours              |  0.2% |   4.0ms |       3 |

Paths starting with `./` or `../` are relative to `http://127.0.0.1:52789/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── … 2.02s (99.6%) js::RunScript
    ├── … 1.72s (84.6%) http://127.0.0.1:52789/ line 4 > injectedScript[8]
    │   ├── … 1.69s (83.1%) globalThis.buildAndRetainDom at ./workload.mjs:1:32
    │   │   ├── 1.56s (76.7%) chartLayouts at 116:24
    │   │   │   ├── 833.3ms (41.1%) h at ./node_modules/d3/dist/d3.min.js:2:235656
    │   │   │   │   └── 831.6ms (41.0%) forEach at self-hosted:2503:20
    │   │   │   │       └── 822.2ms (40.5%) t.forceSimulation/h/< at ./node_modules/d3/dist/d3.min.js:2:235751
    │   │   │   │           ├── 535.0ms (26.4%) f at 2:233501
    │   │   │   │           │   ├── 461.0ms (22.7%, self 8.0%, self 13.5% globally) Fc.visit at 2:105681
    │   │   │   │           │   │   ├── 220.8ms (10.9%, self 12.6% globally) h at 2:233933
    │   │   │   │           │   │   ├── 17.1ms (0.8%, self 1.7% globally) 0x1a7f6e56e008
    │   │   │   │           │   │   └── 61.5ms (3.0%) 10 more callees, led by (1.3%) Cc at 2:101921
    │   │   │   │           │   └── 68.7ms (3.4%) 2 more callees, led by (2.7%) Fc.visitAfter at 2:106049
    │   │   │   │           └── 284.2ms (14.0%) a at 2:231054
    │   │   │   │               ├── 204.1ms (10.1%, self 3.8%) Fc.visit at 2:105681
    │   │   │   │               │   ├── 74.5ms (3.7%, self 4.6% globally) g at 2:231215
    │   │   │   │               │   ├── 27.4ms (1.4%, self 3.4% globally) Cc at 2:101921
    │   │   │   │               │   └── 25.1ms (1.2%) 8 more callees, led by (0.4%) Minor GC
    │   │   │   │               ├── 38.0ms (1.9%) Fc.visitAfter at 2:106049 …
    │   │   │   │               └── … 33.3ms (1.6%, self 1.3%) kc at ./node_modules/d3/dist/d3.min.js:2:101394
    │   │   │   ├── 570.9ms (28.1%) d at ./node_modules/d3/dist/d3.min.js:2:223550
    │   │   │   │   ├── … 529.2ms (26.1%) o at ./node_modules/d3/dist/d3.min.js:2:77004
    │   │   │   │   │   ├── 512.5ms (25.2%, self 15.3%, self 17.7% globally) iu/o/< at 2:77113
    │   │   │   │   │   │   ├── 176.2ms (8.7%, self 2.7%) forEach at self-hosted:107:22
    │   │   │   │   │   │   │   └── 121.3ms (6.0%) 3 more callees, led by (5.0%) p at ./node_modules/d3/dist/d3.min.js:2:77576
    │   │   │   │   │   │   └── 26.7ms (1.3%) au at 2:79110
    │   │   │   │   │   └── 14.8ms (0.7%) 2 more callees, led by (0.6%) 0x1a7f6e56b41c
    │   │   │   │   └── 32.7ms (1.6%) h at 2:223199
    │   │   │   │       └── 30.2ms (1.5%) d/< at 2:1144
    │   │   │   │           ├── 12.0ms (0.6%) g at 2:1758
    │   │   │   │           │   └── 12.0ms (0.6%, self 1.6% globally) y/< at 2:2114
    │   │   │   │           └── … 8.0ms (0.4%, self 1.9% globally) fun_9d100 at file:///lib/aarch64-linux-gnu/libc.so.6
    │   │   │   └── 152.1ms (7.5%) 14 more callees, led by (4.4%) attr at ./node_modules/d3/dist/d3.min.js:2:25709
    │   │   └── 128.3ms (6.3%) 7 more callees, led by (3.2%) call at ./node_modules/d3/dist/d3.min.js:2:25192
    │   └── 25.7ms (1.3%) globalThis.buildAndRetainDom at ./workload.mjs:1:32 …
    ├── … 166.9ms (8.2%) chartLayouts at ./workload.mjs:116:24
    │   ├── … 55.4ms (2.7%, self 1.6%) iu/o/< at ./node_modules/d3/dist/d3.min.js:2:77113
    │   │   └── … 10.7ms (0.5%, self 1.7% globally) js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind) at git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf
    │   └── 108.7ms (5.4%) 4 more callees, led by (4.7%) h at ./node_modules/d3/dist/d3.min.js:2:235656
    └── 138.0ms (6.8%) 20 more callees, led by (2.3%) Ot/< at ./node_modules/d3/dist/d3.min.js:2:16259
```

## CPU

### Hottest functions

#### Self time

Functions with the most time spent within the function body, excluding callees.

|     % |    Time | Function                                                                                                                                                                                                                   | Location                                                                                               |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 17.7% | 358.7ms | `iu/o/<`                                                                                                                                                                                                                   | `./node_modules/d3/dist/d3.min.js:2:77113`                                                             |
| 13.5% | 274.4ms | `Fc.visit`                                                                                                                                                                                                                 | `./node_modules/d3/dist/d3.min.js:2:105681`                                                            |
| 12.6% | 256.5ms | `h`                                                                                                                                                                                                                        | `./node_modules/d3/dist/d3.min.js:2:233933`                                                            |
|  4.6% |  93.1ms | `g`                                                                                                                                                                                                                        | `./node_modules/d3/dist/d3.min.js:2:231215`                                                            |
|  3.4% |  69.0ms | `Cc`                                                                                                                                                                                                                       | `./node_modules/d3/dist/d3.min.js:2:101921`                                                            |
|  3.0% |  60.4ms | `forEach`                                                                                                                                                                                                                  | `self-hosted:107:22`                                                                                   |
|  1.9% |  37.9ms | `fun_9d100`                                                                                                                                                                                                                | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                              |
|  1.8% |  37.1ms | `kc`                                                                                                                                                                                                                       | `./node_modules/d3/dist/d3.min.js:2:101394`                                                            |
|  1.7% |  34.8ms | `js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind)`                                                                                                                                                               | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  1.7% |  34.0ms | `0x1a7f6e56e008`                                                                                                                                                                                                           | `<unknown>`                                                                                            |
|  1.6% |  32.8ms | `y/<`                                                                                                                                                                                                                      | `./node_modules/d3/dist/d3.min.js:2:2114`                                                              |
|  1.5% |  30.2ms | `au`                                                                                                                                                                                                                       | `./node_modules/d3/dist/d3.min.js:2:79110`                                                             |
|  1.3% |  27.2ms | `fun_9e580`                                                                                                                                                                                                                | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                              |
|  1.3% |  26.7ms | `Fc.visitAfter`                                                                                                                                                                                                            | `./node_modules/d3/dist/d3.min.js:2:106049`                                                            |
|  0.9% |  18.9ms | `l`                                                                                                                                                                                                                        | `./node_modules/d3/dist/d3.min.js:2:233696`                                                            |
|  0.9% |  17.4ms | `syscall`                                                                                                                                                                                                                  | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                              |
|  0.7% |  15.0ms | `JS::Value::toTag() const`                                                                                                                                                                                                 | `git:github.com/mozilla-firefox/firefox:js/public/Value.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |
|  0.6% |  12.0ms | `0x1a7f6e56e3b4`                                                                                                                                                                                                           | `<unknown>`                                                                                            |
|  0.6% |  11.5ms | `mozilla::detail::VectorImpl<js::jit::PerfSpewer::DebugEntry, (unsigned long)0, js::SystemAllocPolicy, false>::new_<js::jit::PerfSpewer::DebugEntry>(js::jit::PerfSpewer::DebugEntry*, js::jit::PerfSpewer::DebugEntry&&)` | `git:github.com/mozilla-firefox/firefox:mfbt/Vector.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`        |
|  0.6% |  11.3ms | `forEach`                                                                                                                                                                                                                  | `self-hosted:2503:20`                                                                                  |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Third-party

|     % |    Time | Function        | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 17.7% | 358.7ms | `iu/o/<`        | `./node_modules/d3/dist/d3.min.js:2:77113`  |
| 13.5% | 274.4ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 12.6% | 256.5ms | `h`             | `./node_modules/d3/dist/d3.min.js:2:233933` |
|  4.6% |  93.1ms | `g`             | `./node_modules/d3/dist/d3.min.js:2:231215` |
|  3.4% |  69.0ms | `Cc`            | `./node_modules/d3/dist/d3.min.js:2:101921` |
|  1.8% |  37.1ms | `kc`            | `./node_modules/d3/dist/d3.min.js:2:101394` |
|  1.6% |  32.8ms | `y/<`           | `./node_modules/d3/dist/d3.min.js:2:2114`   |
|  1.5% |  30.2ms | `au`            | `./node_modules/d3/dist/d3.min.js:2:79110`  |
|  1.3% |  26.7ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  0.9% |  18.9ms | `l`             | `./node_modules/d3/dist/d3.min.js:2:233696` |
|  0.3% |   6.6ms | `p`             | `./node_modules/d3/dist/d3.min.js:2:77576`  |
|  0.3% |   6.2ms | `Ic`            | `./node_modules/d3/dist/d3.min.js:2:102458` |
|  0.3% |   6.1ms | `Jh`            | `./node_modules/d3/dist/d3.min.js:2:131218` |
|  0.3% |   5.9ms | `It`            | `./node_modules/d3/dist/d3.min.js:2:16093`  |
|  0.3% |   5.8ms | `Oc`            | `./node_modules/d3/dist/d3.min.js:2:102489` |
|  0.3% |   5.4ms | `l`             | `./node_modules/d3/dist/d3.min.js:2:232151` |
|  0.3% |   5.3ms | `f`             | `./node_modules/d3/dist/d3.min.js:2:233501` |
|  0.2% |   4.9ms | `update`        | `./node_modules/d3/dist/d3.min.js:2:82523`  |
|  0.2% |   4.9ms | `select`        | `./node_modules/d3/dist/d3.min.js:2:22328`  |
|  0.2% |   4.6ms | `Fc.addAll`     | `./node_modules/d3/dist/d3.min.js:2:103087` |

###### Native

|    % |   Time | Function                                                                                                                                                                                                                                                    | Location                                                                                                                |
| ---: | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 1.9% | 37.9ms | `fun_9d100`                                                                                                                                                                                                                                                 | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                                               |
| 1.3% | 27.2ms | `fun_9e580`                                                                                                                                                                                                                                                 | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                                               |
| 0.9% | 17.4ms | `syscall`                                                                                                                                                                                                                                                   | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                                               |
| 0.7% | 15.0ms | `JS::Value::toTag() const`                                                                                                                                                                                                                                  | `git:github.com/mozilla-firefox/firefox:js/public/Value.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`                     |
| 0.6% | 11.5ms | `mozilla::detail::VectorImpl<js::jit::PerfSpewer::DebugEntry, (unsigned long)0, js::SystemAllocPolicy, false>::new_<js::jit::PerfSpewer::DebugEntry>(js::jit::PerfSpewer::DebugEntry*, js::jit::PerfSpewer::DebugEntry&&)`                                  | `git:github.com/mozilla-firefox/firefox:mfbt/Vector.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`                         |
| 0.4% |  8.1ms | `ShortAtomCache::TryMakeSignature<char16_t>(char16_t const*, unsigned long)`                                                                                                                                                                                | `git:github.com/mozilla-firefox/firefox:xpcom/ds/nsAtomTable.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`              |
| 0.4% |  7.9ms | `arena_t::GetNewEmptyBinRun(arena_bin_t*)`                                                                                                                                                                                                                  | `git:github.com/mozilla-firefox/firefox:memory/build/mozjemalloc.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`          |
| 0.4% |  7.7ms | `js::gc::detail::ChunkPtrHasStoreBuffer(void const*)`                                                                                                                                                                                                       | `git:github.com/mozilla-firefox/firefox:js/public/HeapAPI.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`                   |
| 0.4% |  7.6ms | `mozilla::MruCache<mozilla::dom::NodeInfo::NodeInfoInner, mozilla::dom::NodeInfo*, nsNodeInfoManager::NodeInfoCache, (unsigned long)32, (unsigned long)2>::Lookup(mozilla::dom::NodeInfo::NodeInfoInner const&)`                                            | `git:github.com/mozilla-firefox/firefox:mfbt/HashFunctions.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`                  |
| 0.4% |  7.6ms | `js::PropMapTable::addToCache(JS::PropertyKey, mozilla::detail::HashTable<js::MapAndIndex<js::PropMap> const, mozilla::HashSet<js::MapAndIndex<js::PropMap>, js::PropMapTable::Hasher, js::SystemAllocPolicy>::SetHashPolicy, js::SystemAllocPolicy>::Ptr)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/PropMap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`                   |
| 0.4% |  7.4ms | `__aarch64_ldadd8_relax`                                                                                                                                                                                                                                    | `file:///opt/firefox/libxul.so`                                                                                         |
| 0.4% |  7.1ms | `js::NewPlainObjectBaselineFallback(JSContext*, JS::Handle<js::SharedShape*>, js::gc::AllocKind, js::gc::AllocSite*)`                                                                                                                                       | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`             |
| 0.3% |  6.9ms | `std::_Rb_tree_rebalance_for_erase(std::_Rb_tree_node_base*, std::_Rb_tree_node_base&)`                                                                                                                                                                     | `file:///lib/aarch64-linux-gnu/libstdc++.so.6`                                                                          |
| 0.3% |  5.9ms | `<hashbrown::raw::RawTable<(style::values::AtomIdent, ())>>::len`                                                                                                                                                                                           | `git:github.com/mozilla-firefox/firefox:third_party/rust/hashbrown/src/raw.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 0.3% |  5.9ms | `js::NativeObject::growSlots(JSContext*, unsigned int, unsigned int)`                                                                                                                                                                                       | `git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`            |
| 0.3% |  5.8ms | `std::__uniq_ptr_impl<AttrArray::Impl, std::default_delete<AttrArray::Impl> >::reset(AttrArray::Impl*)`                                                                                                                                                     | `file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/c++/11/bits/unique_ptr.h`                          |
| 0.3% |  5.4ms | `js::Interpret(JSContext*, js::RunState&)`                                                                                                                                                                                                                  | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`             |
| 0.3% |  5.3ms | `mozilla::dom::RootedDictionary<mozilla::dom::ReceiveMessageArgument>::trace(JSTracer*)`                                                                                                                                                                    | `git:github.com/mozilla-firefox/firefox:dom/bindings/RootedDictionary.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`       |
| 0.3% |  5.1ms | `js::NewMaybeExternalString<char16_t>(JSContext*, char16_t const*, unsigned long, JSExternalStringCallbacks const*, bool*, js::gc::Heap)`                                                                                                                   | `git:github.com/mozilla-firefox/firefox:js/src/vm/StringType.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`              |
| 0.2% |  5.1ms | `js::NativeObject::addProperty(JSContext*, JS::Handle<js::NativeObject*>, JS::Handle<JS::PropertyKey>, js::PropertyFlags, unsigned int*)`                                                                                                                   | `git:github.com/mozilla-firefox/firefox:js/src/vm/Shape.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`                   |

###### JIT

|    % |   Time | Function         | Location    |
| ---: | -----: | ---------------- | ----------- |
| 1.7% | 34.0ms | `0x1a7f6e56e008` | `<unknown>` |
| 0.6% | 12.0ms | `0x1a7f6e56e3b4` | `<unknown>` |
| 0.4% |  8.7ms | `0x1a7f6e56e368` | `<unknown>` |
| 0.3% |  6.7ms | `0x1a7f6e5b8094` | `<unknown>` |
| 0.3% |  6.1ms | `0x1a7f6e5c6980` | `<unknown>` |
| 0.3% |  5.6ms | `0x1a7f6e56e448` | `<unknown>` |
| 0.2% |  4.7ms | `0x1a7f6e56e4e4` | `<unknown>` |
| 0.2% |  4.6ms | `0x1a7f6e6eaf10` | `<unknown>` |
| 0.2% |  3.7ms | `0x1a7f6e5b2230` | `<unknown>` |
| 0.2% |  3.6ms | `0x1a7f6e6efbc0` | `<unknown>` |
| 0.2% |  3.5ms | `0x1a7f6e5644d4` | `<unknown>` |
| 0.2% |  3.2ms | `0x1a7f6e64cf84` | `<unknown>` |
| 0.2% |  3.1ms | `0x1a7f6e56e3a8` | `<unknown>` |
| 0.1% |  3.0ms | `0x1a7f6e56e444` | `<unknown>` |
| 0.1% |  2.0ms | `0x1a7f6e56e004` | `<unknown>` |
| 0.1% |  2.0ms | `0x1a7f6e5bb4fc` | `<unknown>` |
| 0.1% |  1.9ms | `0x1a7f6e5c7f90` | `<unknown>` |
| 0.1% |  1.9ms | `0x1a7f6e5cf800` | `<unknown>` |
| 0.1% |  1.9ms | `0x1a7f6e5bb45c` | `<unknown>` |
| 0.1% |  1.8ms | `0x1a7f6e5b58cc` | `<unknown>` |

###### Standard library

|    % |   Time | Function                                                                                                                                                     | Location                                                                               |
| ---: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 3.0% | 60.4ms | `forEach`                                                                                                                                                    | `self-hosted:107:22`                                                                   |
| 0.6% | 11.3ms | `forEach`                                                                                                                                                    | `self-hosted:2503:20`                                                                  |
| 0.3% |  6.9ms | `isNaN`                                                                                                                                                      | `self-hosted:2646:22`                                                                  |
| 0.3% |  6.6ms | `core::ptr::write::<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs` |
| 0.2% |  3.5ms | `next`                                                                                                                                                       | `self-hosted:354:27`                                                                   |
| 0.1% |  2.1ms | `from`                                                                                                                                                       | `self-hosted:475:19`                                                                   |
| 0.1% |  1.8ms | `slice`                                                                                                                                                      | `self-hosted:4588:22`                                                                  |
| 0.1% |  1.2ms | `core::mem::replace::<core::option::Option<core::option::Option<u8>>>`                                                                                       | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/mem/mod.rs` |

###### Garbage collector

|     % |   Time | Function                                                                                                | Location                                                                                                  |
| ----: | -----: | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
|  1.7% | 34.8ms | `js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind)`                                            | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |
|  0.5% |  9.7ms | `js::GCData<js::HeapSlot*>::get() const`                                                                | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
|  0.4% |  8.1ms | `js::gc::HeaderWord::get() const`                                                                       | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`        |
|  0.3% |  7.1ms | `js::gc::HeaderWord::setAtomic(unsigned long)`                                                          | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`        |
|  0.3% |  5.7ms | `js::gc::StoreBuffer::putSlot(js::NativeObject*, int, unsigned int, unsigned int)`                      | `git:github.com/mozilla-firefox/firefox:js/src/gc/StoreBuffer.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  0.2% |  3.9ms | `js::gc::AllocSite::incAllocCount()`                                                                    | `git:github.com/mozilla-firefox/firefox:js/src/gc/Pretenuring.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  0.2% |  3.7ms | `js::BarrieredBase<unsigned int>::BarrieredBase(unsigned int const&)`                                   | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
|  0.1% |  2.8ms | `js::gc::CellAllocator::AllocTenuredCellForNurseryAlloc<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  0.1% |  2.1ms | `js::GCBuffer<js::jit::BaselineScript*>::get() const`                                                   | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
|  0.1% |  2.0ms | `js::gc::NurseryCellHeader::allocSite() const`                                                          | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`        |
|  0.1% |  1.9ms | `js::GCData<unsigned int>::get() const`                                                                 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
|  0.1% |  1.8ms | `js::GCData<unsigned long>::get() const`                                                                | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
| <0.1% |  0.6ms | `js::gc::NurseryCellHeader::NurseryCellHeader(js::gc::AllocSite*, JS::TraceKind)`                       | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`        |

##### Lines

Lines with the largest contribution to each function's self time.

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % |    Time | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% | 358.7ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|      % |    Time | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% | 274.4ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|      % |    Time | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% | 256.5ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 93.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 69.0ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `forEach` (`self-hosted:107:22`)

|      % |   Time | Location          |
| -----: | -----: | ----------------- |
| 100.0% | 60.4ms | `self-hosted:107` |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 37.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Location                                                                                                  |
| -----: | -----: | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 34.8ms | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:20` |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 32.8ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `au` (`./node_modules/d3/dist/d3.min.js:2:79110`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 30.2ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 26.7ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:233696`)

|      % |   Time | Location                             |
| -----: | -----: | ------------------------------------ |
| 100.0% | 18.9ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `JS::Value::toTag() const` (`git:github.com/mozilla-firefox/firefox:js/public/Value.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Location                                                                                                |
| -----: | -----: | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 15.0ms | `git:github.com/mozilla-firefox/firefox:js/public/Value.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:789` |

###### `mozilla::detail::VectorImpl<js::jit::PerfSpewer::DebugEntry, (unsigned long)0, js::SystemAllocPolicy, false>::new_<js::jit::PerfSpewer::DebugEntry>(js::jit::PerfSpewer::DebugEntry*, js::jit::PerfSpewer::DebugEntry&&)` (`git:github.com/mozilla-firefox/firefox:mfbt/Vector.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Location                                                                                            |
| -----: | -----: | --------------------------------------------------------------------------------------------------- |
| 100.0% | 11.5ms | `git:github.com/mozilla-firefox/firefox:mfbt/Vector.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:154` |

###### `forEach` (`self-hosted:2503:20`)

|      % |   Time | Location           |
| -----: | -----: | ------------------ |
| 100.0% | 11.3ms | `self-hosted:2503` |

###### `js::GCData<js::HeapSlot*>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                  |
| -----: | ----: | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 9.7ms | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:587` |

###### `js::gc::HeaderWord::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                               |
| -----: | ----: | ------------------------------------------------------------------------------------------------------ |
| 100.0% | 8.1ms | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:114` |

###### `ShortAtomCache::TryMakeSignature<char16_t>(char16_t const*, unsigned long)` (`git:github.com/mozilla-firefox/firefox:xpcom/ds/nsAtomTable.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                       |
| -----: | ----: | -------------------------------------------------------------------------------------------------------------- |
| 100.0% | 8.1ms | `git:github.com/mozilla-firefox/firefox:xpcom/ds/nsAtomTable.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:250` |

###### `arena_t::GetNewEmptyBinRun(arena_bin_t*)` (`git:github.com/mozilla-firefox/firefox:memory/build/mozjemalloc.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |  Time | Location                                                                                                            |
| ----: | ----: | ------------------------------------------------------------------------------------------------------------------- |
| 85.2% | 6.8ms | `git:github.com/mozilla-firefox/firefox:memory/build/mozjemalloc.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:2110` |
| 14.8% | 1.2ms | `git:github.com/mozilla-firefox/firefox:memory/build/mozjemalloc.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:2113` |

###### `js::gc::detail::ChunkPtrHasStoreBuffer(void const*)` (`git:github.com/mozilla-firefox/firefox:js/public/HeapAPI.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                  |
| -----: | ----: | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 7.7ms | `git:github.com/mozilla-firefox/firefox:js/public/HeapAPI.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:732` |

###### `js::PropMapTable::addToCache(JS::PropertyKey, mozilla::detail::HashTable<js::MapAndIndex<js::PropMap> const, mozilla::HashSet<js::MapAndIndex<js::PropMap>, js::PropMapTable::Hasher, js::SystemAllocPolicy>::SetHashPolicy, js::SystemAllocPolicy>::Ptr)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/PropMap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                  |
| -----: | ----: | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 7.6ms | `git:github.com/mozilla-firefox/firefox:js/src/vm/PropMap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:353` |

###### `js::NewPlainObjectBaselineFallback(JSContext*, JS::Handle<js::SharedShape*>, js::gc::AllocKind, js::gc::AllocSite*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                         |
| -----: | ----: | ---------------------------------------------------------------------------------------------------------------- |
| 100.0% | 7.1ms | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:5356` |

###### `js::gc::HeaderWord::setAtomic(unsigned long)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                              |
| -----: | ----: | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 7.1ms | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:98` |

###### `isNaN` (`self-hosted:2646:22`)

|      % |  Time | Location           |
| -----: | ----: | ------------------ |
| 100.0% | 6.9ms | `self-hosted:2646` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 6.6ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `core::ptr::write::<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % |  Time | Location                                                                                    |
| -----: | ----: | ------------------------------------------------------------------------------------------- |
| 100.0% | 6.6ms | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs:1966` |

###### `Ic` (`./node_modules/d3/dist/d3.min.js:2:102458`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 6.2ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 6.1ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `<hashbrown::raw::RawTable<(style::values::AtomIdent, ())>>::len` (`git:github.com/mozilla-firefox/firefox:third_party/rust/hashbrown/src/raw.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                                     |
| -----: | ----: | ---------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.9ms | `git:github.com/mozilla-firefox/firefox:third_party/rust/hashbrown/src/raw.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf:1331` |

###### `It` (`./node_modules/d3/dist/d3.min.js:2:16093`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 5.9ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `std::__uniq_ptr_impl<AttrArray::Impl, std::default_delete<AttrArray::Impl> >::reset(AttrArray::Impl*)` (`file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/c++/11/bits/unique_ptr.h`)

|      % |  Time | Location                                                                                           |
| -----: | ----: | -------------------------------------------------------------------------------------------------- |
| 100.0% | 5.8ms | `file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/c++/11/bits/unique_ptr.h:180` |

###### `Oc` (`./node_modules/d3/dist/d3.min.js:2:102489`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 5.8ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `js::gc::StoreBuffer::putSlot(js::NativeObject*, int, unsigned int, unsigned int)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/StoreBuffer.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                      |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.7ms | `git:github.com/mozilla-firefox/firefox:js/src/gc/StoreBuffer.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:534` |

###### `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                         |
| -----: | ----: | ---------------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.4ms | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:3280` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:232151`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 5.4ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 5.3ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `mozilla::dom::RootedDictionary<mozilla::dom::ReceiveMessageArgument>::trace(JSTracer*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/RootedDictionary.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                             |
| -----: | ----: | -------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.3ms | `git:github.com/mozilla-firefox/firefox:dom/bindings/RootedDictionary.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:19` |

###### `js::NewMaybeExternalString<char16_t>(JSContext*, char16_t const*, unsigned long, JSExternalStringCallbacks const*, bool*, js::gc::Heap)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/StringType.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                        |
| -----: | ----: | --------------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.1ms | `git:github.com/mozilla-firefox/firefox:js/src/vm/StringType.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:2459` |

###### `js::NativeObject::addProperty(JSContext*, JS::Handle<js::NativeObject*>, JS::Handle<JS::PropertyKey>, js::PropertyFlags, unsigned int*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Shape.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |  Time | Location                                                                                                  |
| ----: | ----: | --------------------------------------------------------------------------------------------------------- |
| 76.5% | 3.9ms | `git:github.com/mozilla-firefox/firefox:js/src/vm/Shape.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:435` |
| 23.5% | 1.2ms | `git:github.com/mozilla-firefox/firefox:js/src/vm/Shape.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:353` |

###### `update` (`./node_modules/d3/dist/d3.min.js:2:82523`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 4.9ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 4.9ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103087`)

|      % |  Time | Location                             |
| -----: | ----: | ------------------------------------ |
| 100.0% | 4.6ms | `./node_modules/d3/dist/d3.min.js:2` |

###### `js::gc::AllocSite::incAllocCount()` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Pretenuring.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                      |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 3.9ms | `git:github.com/mozilla-firefox/firefox:js/src/gc/Pretenuring.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:251` |

###### `js::BarrieredBase<unsigned int>::BarrieredBase(unsigned int const&)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                  |
| -----: | ----: | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 3.7ms | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:529` |

###### `next` (`self-hosted:354:27`)

|      % |  Time | Location          |
| -----: | ----: | ----------------- |
| 100.0% | 3.5ms | `self-hosted:354` |

###### `js::gc::CellAllocator::AllocTenuredCellForNurseryAlloc<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                      |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.8ms | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:141` |

###### `from` (`self-hosted:475:19`)

|      % |  Time | Location          |
| -----: | ----: | ----------------- |
| 100.0% | 2.1ms | `self-hosted:475` |

###### `js::GCBuffer<js::jit::BaselineScript*>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                  |
| -----: | ----: | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:923` |

###### `js::gc::NurseryCellHeader::allocSite() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                               |
| -----: | ----: | ------------------------------------------------------------------------------------------------------ |
| 100.0% | 2.0ms | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:608` |

###### `js::GCData<unsigned int>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                  |
| -----: | ----: | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.9ms | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:587` |

###### `slice` (`self-hosted:4588:22`)

|      % |  Time | Location           |
| -----: | ----: | ------------------ |
| 100.0% | 1.8ms | `self-hosted:4588` |

###### `js::GCData<unsigned long>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                                  |
| -----: | ----: | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.8ms | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:587` |

###### `core::mem::replace::<core::option::Option<core::option::Option<u8>>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/mem/mod.rs`)

|      % |  Time | Location                                                                                   |
| -----: | ----: | ------------------------------------------------------------------------------------------ |
| 100.0% | 1.2ms | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/mem/mod.rs:978` |

###### `js::gc::NurseryCellHeader::NurseryCellHeader(js::gc::AllocSite*, JS::TraceKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Location                                                                                               |
| -----: | ----: | ------------------------------------------------------------------------------------------------------ |
| 100.0% | 0.6ms | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:605` |

##### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % |    Time | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% | 358.7ms | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|     % |    Time | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 65.8% | 180.5ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 34.2% |  93.9ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|      % |    Time | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% | 256.5ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

|      % |   Time | Caller     | Location                                    |
| -----: | -----: | ---------- | ------------------------------------------- |
| 100.0% | 93.1ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`)

|     % |   Time | Caller          | Location                                    |
| ----: | -----: | --------------- | ------------------------------------------- |
| 85.6% | 59.1ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 14.4% | 10.0ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `forEach` (`self-hosted:107:22`)

|     % |   Time | Caller   | Location                                   |
| ----: | -----: | -------- | ------------------------------------------ |
| 94.5% | 57.1ms | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |
|  5.5% |  3.3ms | `u`      | `./node_modules/d3/dist/d3.min.js:2:78514` |

###### `fun_9d100` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Caller                                                                      | Location                                                                                                        |
| ----: | -----: | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 71.6% | 27.2ms | `memcpy`                                                                    | `file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/aarch64-linux-gnu/bits/string_fortified.h` |
| 28.4% | 10.8ms | `js::NativeObject::growElementsNoWatchtowerCheck(JSContext*, unsigned int)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`)

|      % |   Time | Caller      | Location                                    |
| -----: | -----: | ----------- | ------------------------------------------- |
| 100.0% | 37.1ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |

###### `js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                                                                                   | Location                                                                                                  |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 34.8ms | `js::gc::ArenaLists::refillFreeListAndAllocate(js::gc::AllocKind, js::gc::ShouldCheckThresholds, js::gc::StallAndRetry)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56e008` (`<unknown>`)

|     % |   Time | Caller     | Location                                    |
| ----: | -----: | ---------- | ------------------------------------------- |
| 55.2% | 18.8ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 44.8% | 15.2ms | `forEach`  | `self-hosted:107:22`                        |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

|     % |   Time | Caller | Location                                  |
| ----: | -----: | ------ | ----------------------------------------- |
| 54.8% | 18.0ms | `g`    | `./node_modules/d3/dist/d3.min.js:2:1758` |
| 45.2% | 14.8ms | `p`    | `./node_modules/d3/dist/d3.min.js:2:1697` |

###### `au` (`./node_modules/d3/dist/d3.min.js:2:79110`)

|      % |   Time | Caller   | Location                                   |
| -----: | -----: | -------- | ------------------------------------------ |
| 100.0% | 30.2ms | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |

###### `fun_9e580` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % |   Time | Caller                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Location                                                                                                        |
| ----: | -----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 65.5% | 17.8ms | `memset`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/aarch64-linux-gnu/bits/string_fortified.h` |
| 27.5% |  7.5ms | `std::__atomic_base<unsigned long>::__atomic_base()`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/c++/11/bits/atomic_base.h`                 |
|  7.0% |  1.9ms | `mozilla::detail::HashTable<mozilla::HashMapEntry<void*, mozilla::JSHolderMap::Entry*>, mozilla::HashMap<void*, mozilla::JSHolderMap::Entry*, mozilla::DefaultHasher<void*, void>, InfallibleAllocPolicy>::MapHashPolicy, InfallibleAllocPolicy>::createTable(InfallibleAllocPolicy&, unsigned int, mozilla::detail::HashTable<mozilla::HashMapEntry<void*, mozilla::JSHolderMap::Entry*>, mozilla::HashMap<void*, mozilla::JSHolderMap::Entry*, mozilla::DefaultHasher<void*, void>, InfallibleAllocPolicy>::MapHashPolicy, InfallibleAllocPolicy>::FailureBehavior)::{lambda(mozilla::detail::EntrySlot<mozilla::HashMapEntry<void*, mozilla::JSHolderMap::Entry*> >&)#1}::operator()(mozilla::detail::EntrySlot<mozilla::HashMapEntry<void*, mozilla::JSHolderMap::Entry*> >&) const` | `git:github.com/mozilla-firefox/firefox:mfbt/HashTable.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`              |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|     % |   Time | Caller | Location                                    |
| ----: | -----: | ------ | ------------------------------------------- |
| 57.2% | 15.3ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |
| 42.8% | 11.5ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:233696`)

|      % |   Time | Caller          | Location                                    |
| -----: | -----: | --------------- | ------------------------------------------- |
| 100.0% | 18.9ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `syscall` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % |  Time | Caller                                                                                                       | Location                                                                                                       |
| ----: | ----: | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| 45.7% | 8.0ms | `mozilla::OffTheBooksCondVar::Notify()`                                                                      | `git:github.com/mozilla-firefox/firefox:xpcom/threads/CondVar.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |
| 42.6% | 7.4ms | `mozilla::OffTheBooksMutex::Unlock()`                                                                        | `git:github.com/mozilla-firefox/firefox:xpcom/threads/Mutex.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`        |
|  8.1% | 1.4ms | `_mmap(void*, unsigned long, int, int, int, long)`                                                           | `git:github.com/mozilla-firefox/firefox:memory/build/Chunk.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`       |
|  3.5% | 0.6ms | `mozilla::FutexSyscall(std::atomic<unsigned int>*, int, unsigned int, timespec const*, void*, unsigned int)` | `git:github.com/mozilla-firefox/firefox:mozglue/misc/Futex_linux.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `JS::Value::toTag() const` (`git:github.com/mozilla-firefox/firefox:js/public/Value.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                        | Location                                                                                            |
| -----: | -----: | ----------------------------- | --------------------------------------------------------------------------------------------------- |
| 100.0% | 15.0ms | `JS::Value::isObject() const` | `git:github.com/mozilla-firefox/firefox:js/public/Value.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56e3b4` (`<unknown>`)

|     % |  Time | Caller          | Location                                    |
| ----: | ----: | --------------- | ------------------------------------------- |
| 48.8% | 5.9ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
| 37.1% | 4.5ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 14.1% | 1.7ms | `hv/w/<`        | `./node_modules/d3/dist/d3.min.js:2:165814` |

###### `mozilla::detail::VectorImpl<js::jit::PerfSpewer::DebugEntry, (unsigned long)0, js::SystemAllocPolicy, false>::new_<js::jit::PerfSpewer::DebugEntry>(js::jit::PerfSpewer::DebugEntry*, js::jit::PerfSpewer::DebugEntry&&)` (`git:github.com/mozilla-firefox/firefox:mfbt/Vector.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                                                                                                                                                                                            | Location                                                                                        |
| -----: | -----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% | 11.5ms | `mozilla::detail::VectorImpl<js::jit::PerfSpewer::DebugEntry, (unsigned long)0, js::SystemAllocPolicy, false>::growTo(mozilla::Vector<js::jit::PerfSpewer::DebugEntry, (unsigned long)0, js::SystemAllocPolicy>&, unsigned long)` | `git:github.com/mozilla-firefox/firefox:mfbt/Vector.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `forEach` (`self-hosted:2503:20`)

|      % |   Time | Caller | Location                                    |
| -----: | -----: | ------ | ------------------------------------------- |
| 100.0% | 11.3ms | `h`    | `./node_modules/d3/dist/d3.min.js:2:235656` |

###### `js::GCData<js::HeapSlot*>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |  Time | Caller                                                      | Location                                                                                              |
| ----: | ----: | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 60.1% | 5.9ms | `js::GCData<js::HeapSlot*>::operator->() const`             | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 39.9% | 3.9ms | `js::GCData<js::HeapSlot*>::operator js::HeapSlot*() const` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56e368` (`<unknown>`)

|     % |  Time | Caller       | Location                                    |
| ----: | ----: | ------------ | ------------------------------------------- |
| 87.6% | 7.6ms | `Fc.visit`   | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 12.4% | 1.1ms | `eachBefore` | `./node_modules/d3/dist/d3.min.js:2:141754` |

###### `js::gc::HeaderWord::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |  Time | Caller                                                                                    | Location                                                                                           |
| ----: | ----: | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 39.5% | 3.2ms | `js::gc::CellWithTenuredGCPointer<js::gc::Cell, js::Shape>::headerPtr() const`            | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 28.3% | 2.3ms | `js::gc::TenuredCellWithNonGCPointer<JSClass const>::headerPtr() const`                   | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 17.0% | 1.4ms | `js::gc::CellWithLengthAndFlags::headerFlagsField() const`                                | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 15.2% | 1.2ms | `js::gc::CellWithTenuredGCPointer<js::gc::TenuredCell, js::BaseShape>::headerPtr() const` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `ShortAtomCache::TryMakeSignature<char16_t>(char16_t const*, unsigned long)` (`git:github.com/mozilla-firefox/firefox:xpcom/ds/nsAtomTable.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                          | Location                                                                                                   |
| -----: | ----: | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 100.0% | 8.1ms | `nsAtomTable::AtomizeMainThread(nsTSubstring<char16_t> const&)` | `git:github.com/mozilla-firefox/firefox:xpcom/ds/nsAtomTable.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `arena_t::GetNewEmptyBinRun(arena_bin_t*)` (`git:github.com/mozilla-firefox/firefox:memory/build/mozjemalloc.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                    | Location                                                                                                       |
| -----: | ----: | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 100.0% | 7.9ms | `arena_t::GetNonFullBinRun(arena_bin_t*)` | `git:github.com/mozilla-firefox/firefox:memory/build/mozjemalloc.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::detail::ChunkPtrHasStoreBuffer(void const*)` (`git:github.com/mozilla-firefox/firefox:js/public/HeapAPI.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                         | Location                                                                                              |
| -----: | ----: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 7.7ms | `js::gc::IsInsideNursery(js::gc::Cell const*)` | `git:github.com/mozilla-firefox/firefox:js/public/HeapAPI.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::MruCache<mozilla::dom::NodeInfo::NodeInfoInner, mozilla::dom::NodeInfo*, nsNodeInfoManager::NodeInfoCache, (unsigned long)32, (unsigned long)2>::Lookup(mozilla::dom::NodeInfo::NodeInfoInner const&)` (`git:github.com/mozilla-firefox/firefox:mfbt/HashFunctions.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                                                                                  | Location                                                                                                         |
| -----: | ----: | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 100.0% | 7.6ms | `nsNodeInfoManager::GetNodeInfo(nsTSubstring<char16_t> const&, nsAtom*, int, unsigned short, mozilla::dom::NodeInfo**)` | `git:github.com/mozilla-firefox/firefox:dom/base/nsNodeInfoManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::PropMapTable::addToCache(JS::PropertyKey, mozilla::detail::HashTable<js::MapAndIndex<js::PropMap> const, mozilla::HashSet<js::MapAndIndex<js::PropMap>, js::PropMapTable::Hasher, js::SystemAllocPolicy>::SetHashPolicy, js::SystemAllocPolicy>::Ptr)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/PropMap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                                                 | Location                                                                                                  |
| -----: | ----: | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 7.6ms | `js::PropMapTable::lookup(js::PropMap*, unsigned int, JS::PropertyKey, unsigned int*)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/PropMap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `__aarch64_ldadd8_relax` (`file:///opt/firefox/libxul.so`)

|      % |  Time | Caller                                                                           | Location                                                                                        |
| -----: | ----: | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% | 7.4ms | `std::__atomic_base<unsigned long>::fetch_add(unsigned long, std::memory_order)` | `file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/c++/11/bits/atomic_base.h` |

###### `js::NewPlainObjectBaselineFallback(JSContext*, JS::Handle<js::SharedShape*>, js::gc::AllocKind, js::gc::AllocSite*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller           | Location    |
| -----: | ----: | ---------------- | ----------- |
| 100.0% | 7.1ms | `0x1a7f6e56b41c` | `<unknown>` |

###### `js::gc::HeaderWord::setAtomic(unsigned long)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                   | Location                                                                                           |
| -----: | ----: | ---------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 7.1ms | `js::gc::HeaderWord::set(unsigned long)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `std::_Rb_tree_rebalance_for_erase(std::_Rb_tree_node_base*, std::_Rb_tree_node_base&)` (`file:///lib/aarch64-linux-gnu/libstdc++.so.6`)

|      % |  Time | Caller                                                                                                                                                                                                                                             | Location                                                                                     |
| -----: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 100.0% | 6.9ms | `std::_Rb_tree<RefPtr<mozilla::Task>, RefPtr<mozilla::Task>, std::_Identity<RefPtr<mozilla::Task> >, mozilla::Task::PriorityCompare, std::allocator<RefPtr<mozilla::Task> > >::_M_erase_aux(std::_Rb_tree_const_iterator<RefPtr<mozilla::Task> >)` | `file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/c++/11/bits/stl_tree.h` |

###### `isNaN` (`self-hosted:2646:22`)

|      % |  Time | Caller     | Location                                    |
| -----: | ----: | ---------- | ------------------------------------------- |
| 100.0% | 6.9ms | `Fc.cover` | `./node_modules/d3/dist/d3.min.js:2:103436` |

###### `0x1a7f6e5b8094` (`<unknown>`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 6.7ms | `Jh`   | `./node_modules/d3/dist/d3.min.js:2:131218` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

|      % |  Time | Caller    | Location             |
| -----: | ----: | --------- | -------------------- |
| 100.0% | 6.6ms | `forEach` | `self-hosted:107:22` |

###### `core::ptr::write::<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % |  Time | Caller                                                                                                                                                                | Location                                                                                |
| -----: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% | 6.6ms | `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push_mut` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs` |

###### `Ic` (`./node_modules/d3/dist/d3.min.js:2:102458`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 6.2ms | `kc`   | `./node_modules/d3/dist/d3.min.js:2:101394` |

###### `0x1a7f6e5c6980` (`<unknown>`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 6.1ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:218226` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

|      % |  Time | Caller  | Location                                    |
| -----: | ----: | ------- | ------------------------------------------- |
| 100.0% | 6.1ms | `point` | `./node_modules/d3/dist/d3.min.js:2:131542` |

###### `<hashbrown::raw::RawTable<(style::values::AtomIdent, ())>>::len` (`git:github.com/mozilla-firefox/firefox:third_party/rust/hashbrown/src/raw.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                                 | Location                                                                                                                |
| -----: | ----: | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.9ms | `<hashbrown::raw::RawTable<(style::values::AtomIdent, ())>>::is_empty` | `git:github.com/mozilla-firefox/firefox:third_party/rust/hashbrown/src/raw.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::NativeObject::growSlots(JSContext*, unsigned int, unsigned int)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                                         | Location                                                                                                     |
| -----: | ----: | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| 100.0% | 5.9ms | `js::NativeObject::growSlotsPure(JSContext*, js::NativeObject*, unsigned int)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `It` (`./node_modules/d3/dist/d3.min.js:2:16093`)

|      % |  Time | Caller | Location                                   |
| -----: | ----: | ------ | ------------------------------------------ |
| 100.0% | 5.9ms | `attr` | `./node_modules/d3/dist/d3.min.js:2:25709` |

###### `std::__uniq_ptr_impl<AttrArray::Impl, std::default_delete<AttrArray::Impl> >::reset(AttrArray::Impl*)` (`file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/c++/11/bits/unique_ptr.h`)

|      % |  Time | Caller                                                                                             | Location                                                                                       |
| -----: | ----: | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% | 5.8ms | `std::unique_ptr<AttrArray::Impl, std::default_delete<AttrArray::Impl> >::reset(AttrArray::Impl*)` | `file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/c++/11/bits/unique_ptr.h` |

###### `Oc` (`./node_modules/d3/dist/d3.min.js:2:102489`)

|      % |  Time | Caller      | Location                                    |
| -----: | ----: | ----------- | ------------------------------------------- |
| 100.0% | 5.8ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |

###### `js::gc::StoreBuffer::putSlot(js::NativeObject*, int, unsigned int, unsigned int)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/StoreBuffer.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                                                      | Location                                                                                              |
| -----: | ----: | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 5.7ms | `js::HeapSlot::post(js::NativeObject*, js::HeapSlot::Kind, unsigned int, JS::Value const&)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56e448` (`<unknown>`)

|      % |  Time | Caller          | Location                                    |
| -----: | ----: | --------------- | ------------------------------------------- |
| 100.0% | 5.6ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                       | Location                                                                                                    |
| -----: | ----: | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.4ms | `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:232151`)

|      % |  Time | Caller                  | Location                                    |
| -----: | ----: | ----------------------- | ------------------------------------------- |
| 100.0% | 5.4ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|      % |  Time | Caller                  | Location                                    |
| -----: | ----: | ----------------------- | ------------------------------------------- |
| 100.0% | 5.3ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |

###### `mozilla::dom::RootedDictionary<mozilla::dom::ReceiveMessageArgument>::trace(JSTracer*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/RootedDictionary.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                               | Location                                                                                                    |
| -----: | ----: | ------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.3ms | `JS::AutoGCRooter::trace(JSTracer*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/RootMarking.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::NewMaybeExternalString<char16_t>(JSContext*, char16_t const*, unsigned long, JSExternalStringCallbacks const*, bool*, js::gc::Heap)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/StringType.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                                                                             | Location                                                                                           |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| 100.0% | 5.1ms | `JS_NewMaybeExternalUCString(JSContext*, char16_t const*, unsigned long, JSExternalStringCallbacks const*, bool*)` | `git:github.com/mozilla-firefox/firefox:js/src/jsapi.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::NativeObject::addProperty(JSContext*, JS::Handle<js::NativeObject*>, JS::Handle<JS::PropertyKey>, js::PropertyFlags, unsigned int*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Shape.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                                                                                                                                   | Location                                                                                                     |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| 100.0% | 5.1ms | `AddOrChangeProperty<(IsAddOrChange)0>(JSContext*, JS::Handle<js::NativeObject*>, JS::Handle<JS::PropertyKey>, JS::Handle<JS::PropertyDescriptor>, js::PropertyResult*)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `update` (`./node_modules/d3/dist/d3.min.js:2:82523`)

|      % |  Time | Caller | Location                                   |
| -----: | ----: | ------ | ------------------------------------------ |
| 100.0% | 4.9ms | `Su`   | `./node_modules/d3/dist/d3.min.js:2:82034` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|     % |  Time | Caller                           | Location                                   |
| ----: | ----: | -------------------------------- | ------------------------------------------ |
| 77.1% | 3.8ms | `append`                         | `./node_modules/d3/dist/d3.min.js:2:26726` |
| 22.9% | 1.1ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:201:13`                    |

###### `0x1a7f6e56e4e4` (`<unknown>`)

|      % |  Time | Caller     | Location                                   |
| -----: | ----: | ---------- | ------------------------------------------ |
| 100.0% | 4.7ms | `append/<` | `./node_modules/d3/dist/d3.min.js:2:26793` |

###### `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103087`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 4.6ms | `$c`   | `./node_modules/d3/dist/d3.min.js:2:102050` |

###### `0x1a7f6e6eaf10` (`<unknown>`)

|      % |  Time | Caller     | Location                                   |
| -----: | ----: | ---------- | ------------------------------------------ |
| 100.0% | 4.6ms | `append/<` | `./node_modules/d3/dist/d3.min.js:2:26793` |

###### `js::gc::AllocSite::incAllocCount()` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Pretenuring.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                                           | Location                                                                                                  |
| -----: | ----: | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 3.9ms | `js::Nursery::tryAllocateCell(js::gc::AllocSite*, unsigned long, JS::TraceKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e5b2230` (`<unknown>`)

|      % |  Time | Caller   | Location                                   |
| -----: | ----: | -------- | ------------------------------------------ |
| 100.0% | 3.7ms | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |

###### `js::BarrieredBase<unsigned int>::BarrieredBase(unsigned int const&)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                  | Location                                                                                              |
| -----: | ----: | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 3.7ms | `js::GCData<unsigned int>::GCData(unsigned int const&)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e6efbc0` (`<unknown>`)

|      % |  Time | Caller | Location                                  |
| -----: | ----: | ------ | ----------------------------------------- |
| 100.0% | 3.6ms | `has`  | `./node_modules/d3/dist/d3.min.js:2:3791` |

###### `0x1a7f6e5644d4` (`<unknown>`)

|      % |  Time | Caller | Location                                   |
| -----: | ----: | ------ | ------------------------------------------ |
| 100.0% | 3.5ms | `p`    | `./node_modules/d3/dist/d3.min.js:2:77576` |

###### `next` (`self-hosted:354:27`)

|      % |  Time | Caller | Location                                  |
| -----: | ----: | ------ | ----------------------------------------- |
| 100.0% | 3.5ms | `J`    | `./node_modules/d3/dist/d3.min.js:2:8205` |

###### `0x1a7f6e64cf84` (`<unknown>`)

|      % |  Time | Caller      | Location                                   |
| -----: | ----: | ----------- | ------------------------------------------ |
| 100.0% | 3.2ms | `_legalize` | `./node_modules/d3/dist/d3.min.js:2:85279` |

###### `0x1a7f6e56e3a8` (`<unknown>`)

|     % |  Time | Caller          | Location                                    |
| ----: | ----: | --------------- | ------------------------------------------- |
| 63.4% | 2.0ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 36.6% | 1.1ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `0x1a7f6e56e444` (`<unknown>`)

|     % |  Time | Caller      | Location                                    |
| ----: | ----: | ----------- | ------------------------------------------- |
| 74.2% | 2.2ms | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |
| 25.8% | 0.8ms | `Fc.visit`  | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `js::gc::CellAllocator::AllocTenuredCellForNurseryAlloc<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                                                                                                                               | Location                                                                                                    |
| -----: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.8ms | `js::gc::CellAllocator::AllocNurseryOrTenuredCell<(JS::TraceKind)0, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, unsigned long, js::gc::Heap, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `from` (`self-hosted:475:19`)

|      % |  Time | Caller        | Location                                    |
| -----: | ----: | ------------- | ------------------------------------------- |
| 100.0% | 2.1ms | `Ag/l.domain` | `./node_modules/d3/dist/d3.min.js:2:155179` |

###### `js::GCBuffer<js::jit::BaselineScript*>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                                              | Location                                                                                              |
| -----: | ----: | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `js::GCBuffer<js::jit::BaselineScript*>::operator js::jit::BaselineScript*() const` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::NurseryCellHeader::allocSite() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                    | Location                                                                                           |
| -----: | ----: | ----------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 2.0ms | `js::gc::NurseryCellHeader::zone() const` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56e004` (`<unknown>`)

|      % |  Time | Caller     | Location                                    |
| -----: | ----: | ---------- | ------------------------------------------- |
| 100.0% | 2.0ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `0x1a7f6e5bb4fc` (`<unknown>`)

|      % |  Time | Caller | Location                                  |
| -----: | ----: | ------ | ----------------------------------------- |
| 100.0% | 2.0ms | `X`    | `./node_modules/d3/dist/d3.min.js:2:5919` |

###### `js::GCData<unsigned int>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                    | Location                                                                                              |
| -----: | ----: | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 1.9ms | `js::GCData<unsigned int>::operator unsigned int() const` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e5c7f90` (`<unknown>`)

|      % |  Time | Caller | Location             |
| -----: | ----: | ------ | -------------------- |
| 100.0% | 1.9ms | `next` | `self-hosted:354:27` |

###### `0x1a7f6e5cf800` (`<unknown>`)

|      % |  Time | Caller | Location                                   |
| -----: | ----: | ------ | ------------------------------------------ |
| 100.0% | 1.9ms | `jt/<` | `./node_modules/d3/dist/d3.min.js:2:16602` |

###### `0x1a7f6e5bb45c` (`<unknown>`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 1.9ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `0x1a7f6e5b58cc` (`<unknown>`)

|      % |  Time | Caller   | Location                                   |
| -----: | ----: | -------- | ------------------------------------------ |
| 100.0% | 1.8ms | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |

###### `slice` (`self-hosted:4588:22`)

|      % |  Time | Caller   | Location                                    |
| -----: | ----: | -------- | ------------------------------------------- |
| 100.0% | 1.8ms | `hv/w/<` | `./node_modules/d3/dist/d3.min.js:2:165814` |

###### `js::GCData<unsigned long>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                      | Location                                                                                              |
| -----: | ----: | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% | 1.8ms | `js::GCData<unsigned long>::operator unsigned long() const` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `core::mem::replace::<core::option::Option<core::option::Option<u8>>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/mem/mod.rs`)

|      % |  Time | Caller                                                      | Location                                                                              |
| -----: | ----: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% | 1.2ms | `<core::option::Option<core::option::Option<u8>>>::replace` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/option.rs` |

###### `js::gc::NurseryCellHeader::NurseryCellHeader(js::gc::AllocSite*, JS::TraceKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                                           | Location                                                                                                  |
| -----: | ----: | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 0.6ms | `js::Nursery::tryAllocateCell(js::gc::AllocSite*, unsigned long, JS::TraceKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

#### Total time

Functions with the most time spent within the function and its callees.

##### Categories

Categories accounting for at least 1.0% of self time.

###### Third-party

|     % |    Time | Function                | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 47.1% | 956.1ms | `h`                     | `./node_modules/d3/dist/d3.min.js:2:235656` |
| 46.5% | 943.0ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |
| 37.7% | 766.1ms | `Fc.visit`              | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 33.1% | 671.3ms | `d`                     | `./node_modules/d3/dist/d3.min.js:2:223550` |
| 30.3% | 615.3ms | `i`                     | `./node_modules/d3/dist/d3.min.js:2:76807`  |
| 30.2% | 612.6ms | `o`                     | `./node_modules/d3/dist/d3.min.js:2:77004`  |
| 30.2% | 612.6ms | `iu/i/<`                | `./node_modules/d3/dist/d3.min.js:2:76982`  |
| 29.6% | 601.8ms | `f`                     | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 29.4% | 595.9ms | `iu/o/<`                | `./node_modules/d3/dist/d3.min.js:2:77113`  |
| 16.4% | 332.8ms | `a`                     | `./node_modules/d3/dist/d3.min.js:2:231054` |
| 12.7% | 257.4ms | `h`                     | `./node_modules/d3/dist/d3.min.js:2:233933` |
|  8.2% | 165.7ms | `each`                  | `./node_modules/d3/dist/d3.min.js:2:25558`  |
|  7.2% | 145.5ms | `attr`                  | `./node_modules/d3/dist/d3.min.js:2:25709`  |
|  6.3% | 128.0ms | `p`                     | `./node_modules/d3/dist/d3.min.js:2:77576`  |
|  4.9% |  98.6ms | `hn/<`                  | `./node_modules/d3/dist/d3.min.js:2:18176`  |
|  4.7% |  95.8ms | `Fc.visitAfter`         | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  4.6% |  93.1ms | `g`                     | `./node_modules/d3/dist/d3.min.js:2:231215` |
|  4.0% |  80.8ms | `call`                  | `./node_modules/d3/dist/d3.min.js:2:25192`  |
|  3.8% |  77.2ms | `select`                | `./node_modules/d3/dist/d3.min.js:2:22328`  |
|  3.6% |  72.4ms | `append`                | `./node_modules/d3/dist/d3.min.js:2:26726`  |

###### Native

|      % |  Time | Function                                                                                                                                               | Location                                                                                                                |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `nsThread::ProcessNextEvent(bool, bool*)`                                                                                                              | `git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThread.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`            |
| 100.0% | 2.03s | `NS_ProcessNextEvent(nsIThread*, bool)`                                                                                                                | `git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`       |
| 100.0% | 2.03s | `mozilla::ipc::MessagePump::Run(base::MessagePump::Delegate*)`                                                                                         | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessagePump.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`              |
| 100.0% | 2.03s | `MessageLoop::RunInternal()`                                                                                                                           | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 100.0% | 2.03s | `MessageLoop::RunHandler()`                                                                                                                            | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 100.0% | 2.03s | `MessageLoop::Run()`                                                                                                                                   | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 100.0% | 2.03s | `nsBaseAppShell::Run()`                                                                                                                                | `git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`             |
| 100.0% | 2.03s | `nsAppShell::Run()`                                                                                                                                    | `git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`             |
| 100.0% | 2.03s | `XRE_RunAppShell()`                                                                                                                                    | `git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |
| 100.0% | 2.03s | `XRE_InitChildProcess(int, char**, XREChildData const*)`                                                                                               | `git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |
| 100.0% | 2.03s | `XRE_InitChildProcess`                                                                                                                                 | `<unknown>`                                                                                                             |
| 100.0% | 2.03s | `main`                                                                                                                                                 | `git:github.com/mozilla-firefox/firefox:browser/app/nsBrowserApp.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`          |
| 100.0% | 2.03s | `fun_276d0`                                                                                                                                            | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                                               |
| 100.0% | 2.03s | `_libc_start_main`                                                                                                                                     | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                                               |
| 100.0% | 2.03s | `_start`                                                                                                                                               | `file:///opt/firefox/firefox-bin`                                                                                       |
| 100.0% | 2.03s | `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)`                                          | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`           |
| 100.0% | 2.03s | `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`           |
| 100.0% | 2.03s | `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)`                             | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`           |
| 100.0% | 2.03s | `mozilla::ipc::MessageChannel::MessageTask::Run()`                                                                                                     | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`           |
| 100.0% | 2.03s | `mozilla::RunnableTask::Run()`                                                                                                                         | `git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |

###### JIT

|    % |   Time | Function         | Location    |
| ---: | -----: | ---------------- | ----------- |
| 3.1% | 63.9ms | `0x1a7f6e6a289c` | `<unknown>` |
| 2.2% | 45.3ms | `0x1a7f6e56b49c` | `<unknown>` |
| 2.0% | 41.6ms | `0x1a7f6e6b8830` | `<unknown>` |
| 2.0% | 41.1ms | `0x1a7f6e5644f0` | `<unknown>` |
| 1.7% | 35.5ms | `0x1a7f6e6c2b8c` | `<unknown>` |
| 1.7% | 34.0ms | `0x1a7f6e56e008` | `<unknown>` |
| 1.3% | 26.8ms | `0x1a7f6e56739c` | `<unknown>` |
| 1.1% | 21.8ms | `0x1a7f6e6b504c` | `<unknown>` |
| 1.0% | 21.2ms | `0x1a7f6e564ec8` | `<unknown>` |
| 0.8% | 16.6ms | `0x1a7f6e56b964` | `<unknown>` |
| 0.8% | 16.1ms | `0x1a7f6e569ec4` | `<unknown>` |
| 0.8% | 16.0ms | `0x1a7f6e756128` | `<unknown>` |
| 0.7% | 14.3ms | `0x1a7f6e5694a4` | `<unknown>` |
| 0.6% | 12.0ms | `0x1a7f6e56e3b4` | `<unknown>` |
| 0.6% | 11.9ms | `0x1a7f6e56b41c` | `<unknown>` |
| 0.4% |  8.7ms | `0x1a7f6e56e368` | `<unknown>` |
| 0.4% |  8.0ms | `0x1a7f6e5d9008` | `<unknown>` |
| 0.4% |  7.1ms | `0x1a7f6e72e3d0` | `<unknown>` |
| 0.3% |  7.1ms | `0x1a7f6e564388` | `<unknown>` |
| 0.3% |  6.7ms | `0x1a7f6e5b8094` | `<unknown>` |

###### Standard library

|     % |    Time | Function                                                                                                                                                              | Location                                                                                |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 99.6% |   2.02s | `receiveMessage`                                                                                                                                                      | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23`      |
| 99.6% |   2.02s | `evaluate.sandbox/promise<`                                                                                                                                           | `chrome://remote/content/marionette/evaluate.sys.mjs:103:29`                            |
| 99.6% |   2.02s | `evaluate.sandbox`                                                                                                                                                    | `chrome://remote/content/marionette/evaluate.sys.mjs:77:29`                             |
| 99.6% |   2.02s | `executeScript`                                                                                                                                                       | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`      |
| 47.0% | 954.4ms | `forEach`                                                                                                                                                             | `self-hosted:2503:20`                                                                   |
| 30.5% | 619.1ms | `map`                                                                                                                                                                 | `self-hosted:125:18`                                                                    |
| 10.0% | 203.1ms | `forEach`                                                                                                                                                             | `self-hosted:107:22`                                                                    |
|  0.4% |   8.6ms | `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push_mut` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs` |
|  0.4% |   8.6ms | `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push`     | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs` |
|  0.3% |   6.9ms | `isNaN`                                                                                                                                                               | `self-hosted:2646:22`                                                                   |
|  0.3% |   6.6ms | `core::ptr::write::<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>`          | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`  |
|  0.3% |   5.4ms | `next`                                                                                                                                                                | `self-hosted:354:27`                                                                    |
|  0.2% |   3.4ms | `from`                                                                                                                                                                | `self-hosted:475:19`                                                                    |
|  0.1% |   2.1ms | `core::ptr::drop_glue::<hashbrown::raw::RawTable<(selectors::tree::OpaqueElement, i32)>>`                                                                             | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`  |
|  0.1% |   2.1ms | `core::ptr::drop_glue::<hashbrown::map::HashMap<selectors::tree::OpaqueElement, i32, rustc_hash::FxBuildHasher>>`                                                     | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`  |
|  0.1% |   2.1ms | `core::ptr::drop_glue::<selectors::nth_index_cache::NthIndexCacheInner>`                                                                                              | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`  |
|  0.1% |   2.1ms | `core::ptr::drop_glue::<selectors::nth_index_cache::NthIndexCache>`                                                                                                   | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`  |
|  0.1% |   2.1ms | `core::ptr::drop_glue::<selectors::context::SelectorCaches>`                                                                                                          | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`  |
|  0.1% |   2.1ms | `alloc::alloc::realloc_nonnull`                                                                                                                                       | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/alloc.rs`   |
|  0.1% |   2.1ms | `<alloc::alloc::Global>::grow_impl_runtime`                                                                                                                           | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/alloc.rs`   |

###### Garbage collector

|    % |   Time | Function                                                                                                                                                                                                                         | Location                                                                                                    |
| ---: | -----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 3.2% | 64.7ms | `js::gc::CellAllocator::AllocNurseryOrTenuredCell<(JS::TraceKind)0, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, unsigned long, js::gc::Heap, js::gc::AllocSite*)`                                                             | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 2.8% | 57.6ms | `js::gc::CellAllocator::NewObject<js::NativeObject, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, js::gc::Heap, JSClass const*, js::gc::AllocSite*)`                                                                            | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 2.8% | 57.6ms | `js::gc::CellAllocator::NewCell<js::NativeObject, (js::AllowGC)1, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&>(JSContext*, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 2.6% | 53.8ms | `js::gc::GCRuntime::collectNursery(JS::GCOptions, JS::GCReason, js::gcstats::PhaseKind)`                                                                                                                                         | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`          |
| 2.6% | 53.8ms | `js::gc::GCRuntime::minorGC(JS::GCReason, js::gcstats::PhaseKind)`                                                                                                                                                               | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`          |
| 2.6% | 53.8ms | `js::gc::CellAllocator::RetryNurseryAlloc<(js::AllowGC)1>(JSContext*, JS::TraceKind, js::gc::AllocKind, unsigned long, js::gc::AllocSite*)`                                                                                      | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`   |
| 2.6% | 53.2ms | `js::Nursery::collect(JS::GCOptions, JS::GCReason)`                                                                                                                                                                              | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
| 2.3% | 45.8ms | `js::gc::ArenaLists::refillFreeListAndAllocate(js::gc::AllocKind, js::gc::ShouldCheckThresholds, js::gc::StallAndRetry)`                                                                                                         | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`   |
| 2.0% | 39.8ms | `Minor GC`                                                                                                                                                                                                                       | `<unknown>`                                                                                                 |
| 1.9% | 38.3ms | `js::Nursery::doCollection(js::gc::AutoGCSession&, JS::GCOptions, JS::GCReason)`                                                                                                                                                 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
| 1.7% | 34.8ms | `js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind)`                                                                                                                                                                     | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |
| 1.5% | 30.0ms | `js::gc::GCRuntime::refillFreeList(JS::Zone*, js::gc::AllocKind)`                                                                                                                                                                | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`   |
| 1.5% | 30.0ms | `js::gc::CellAllocator::AllocTenuredCellUnchecked<(js::AllowGC)1>(JS::Zone*, js::gc::AllocKind)`                                                                                                                                 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`   |
| 1.3% | 25.5ms | `js::gc::TenuringTracer::collectToObjectFixedPoint()`                                                                                                                                                                            | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |
| 1.1% | 22.5ms | `js::gc::CellAllocator::AllocTenuredCell<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)`                                                                                                                                         | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`   |
| 1.1% | 22.5ms | `js::gc::CellAllocator::NewTenuredCell<js::DictionaryShape, (js::AllowGC)1, JS::Handle<js::NativeObject*>&>(JSContext*, JS::Handle<js::NativeObject*>&)`                                                                         | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 1.1% | 22.5ms | `js::gc::CellAllocator::NewCell<js::DictionaryShape, (js::AllowGC)1, JS::Handle<js::NativeObject*>&>(JSContext*, JS::Handle<js::NativeObject*>&)`                                                                                | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 0.9% | 17.8ms | `js::gc::TenuringTracer::promoteObjectSlow(JSObject*)`                                                                                                                                                                           | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |
| 0.9% | 17.8ms | `js::gc::TenuringTracer::promoteObject(JSObject*)`                                                                                                                                                                               | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |
| 0.9% | 17.8ms | `js::gc::TenuringTracer::traverse(JS::Value*)`                                                                                                                                                                                   | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `nsThread::ProcessNextEvent(bool, bool*)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThread.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                  | Location                                                                                                          |
| -----: | ----: | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `NS_ProcessNextEvent(nsIThread*, bool)` | `git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `NS_ProcessNextEvent(nsIThread*, bool)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                         | Location                                                                                                   |
| -----: | ----: | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `mozilla::ipc::MessagePump::Run(base::MessagePump::Delegate*)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessagePump.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::ipc::MessagePump::Run(base::MessagePump::Delegate*)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessagePump.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                       | Location                                                                                                                |
| -----: | ----: | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `MessageLoop::RunInternal()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `MessageLoop::RunInternal()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                      | Location                                                                                                                |
| -----: | ----: | --------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `MessageLoop::RunHandler()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `MessageLoop::RunHandler()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller               | Location                                                                                                                |
| -----: | ----: | -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `MessageLoop::Run()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `MessageLoop::Run()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                   | Location                                                                                                           |
| -----: | ----: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 2.03s | `nsBaseAppShell::Run()`                                  | `git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`        |
| 100.0% | 2.03s | `XRE_InitChildProcess(int, char**, XREChildData const*)` | `git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `nsBaseAppShell::Run()` (`git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller              | Location                                                                                                    |
| -----: | ----: | ------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `nsAppShell::Run()` | `git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `nsAppShell::Run()` (`git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller              | Location                                                                                                           |
| -----: | ----: | ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 2.03s | `XRE_RunAppShell()` | `git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `XRE_RunAppShell()` (`git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                       | Location                                                                                                                |
| -----: | ----: | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `MessageLoop::RunInternal()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `XRE_InitChildProcess(int, char**, XREChildData const*)` (`git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                 | Location    |
| -----: | ----: | ---------------------- | ----------- |
| 100.0% | 2.03s | `XRE_InitChildProcess` | `<unknown>` |

###### `XRE_InitChildProcess` (`<unknown>`)

|      % |  Time | Caller | Location                                                                                                       |
| -----: | ----: | ------ | -------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `main` | `git:github.com/mozilla-firefox/firefox:browser/app/nsBrowserApp.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `main` (`git:github.com/mozilla-firefox/firefox:browser/app/nsBrowserApp.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller      | Location                                  |
| -----: | ----: | ----------- | ----------------------------------------- |
| 100.0% | 2.03s | `fun_276d0` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_276d0` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller             | Location                                  |
| -----: | ----: | ------------------ | ----------------------------------------- |
| 100.0% | 2.03s | `_libc_start_main` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `_libc_start_main` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Caller   | Location                          |
| -----: | ----: | -------- | --------------------------------- |
| 100.0% | 2.03s | `_start` | `file:///opt/firefox/firefox-bin` |

###### `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                                                                                                                 | Location                                                                                                      |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                                                                                                     | Location                                                                                                      |
| -----: | ----: | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                             | Location                                                                                                      |
| -----: | ----: | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `mozilla::ipc::MessageChannel::MessageTask::Run()` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::ipc::MessageChannel::MessageTask::Run()` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                         | Location                                                                                                           |
| -----: | ----: | ------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 2.03s | `mozilla::RunnableTask::Run()` | `git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Caller                                             | Location                                                                                                           |
| -----: | ----: | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 2.03s | `mozilla::TaskController::RunTask(mozilla::Task*)` | `git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `receiveMessage` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23`)

|      % |  Time | Caller          | Location    |
| -----: | ----: | --------------- | ----------- |
| 100.0% | 2.02s | `js::RunScript` | `<unknown>` |

###### `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`)

|      % |  Time | Caller          | Location    |
| -----: | ----: | --------------- | ----------- |
| 100.0% | 2.02s | `js::RunScript` | `<unknown>` |

###### `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`)

|      % |  Time | Caller          | Location                                                                           |
| -----: | ----: | --------------- | ---------------------------------------------------------------------------------- |
| 100.0% | 2.02s | `executeScript` | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22` |

###### `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`)

|      % |  Time | Caller           | Location                                                                           |
| -----: | ----: | ---------------- | ---------------------------------------------------------------------------------- |
| 100.0% | 2.02s | `receiveMessage` | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235656`)

|     % |    Time | Caller                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 97.2% | 929.7ms | `chartLayouts`                             | `./workload.mjs:116:24`                                                                                     |
|  1.8% |  17.2ms | `js::RunScript`                            | `<unknown>`                                                                                                 |
|  1.0% |   9.2ms | `js::Interpret(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `forEach` (`self-hosted:2503:20`)

|      % |    Time | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% | 954.4ms | `h`    | `./node_modules/d3/dist/d3.min.js:2:235656` |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235751`)

|      % |    Time | Caller    | Location              |
| -----: | ------: | --------- | --------------------- |
| 100.0% | 943.0ms | `forEach` | `self-hosted:2503:20` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|     % |    Time | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 68.1% | 521.6ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 31.9% | 244.6ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223550`)

|     % |    Time | Caller          | Location                |
| ----: | ------: | --------------- | ----------------------- |
| 97.5% | 654.6ms | `chartLayouts`  | `./workload.mjs:116:24` |
|  2.5% |  16.6ms | `js::RunScript` | `<unknown>`             |

###### `map` (`self-hosted:125:18`)

|     % |    Time | Caller                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 95.8% | 593.3ms | `i`                                        | `./node_modules/d3/dist/d3.min.js:2:76807`                                                                  |
|  2.5% |  15.3ms | `js::Interpret(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  1.3% |   8.0ms | `js::RunScript`                            | `<unknown>`                                                                                                 |
|  0.4% |   2.6ms | `d`                                        | `./node_modules/d3/dist/d3.min.js:2:223550`                                                                 |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

|     % |    Time | Caller          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 97.3% | 598.6ms | `d`             | `./node_modules/d3/dist/d3.min.js:2:223550` |
|  2.7% |  16.6ms | `js::RunScript` | `<unknown>`                                 |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

|     % |    Time | Caller          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 99.7% | 610.6ms | `iu/i/<`        | `./node_modules/d3/dist/d3.min.js:2:76982` |
|  0.3% |   2.0ms | `js::RunScript` | `<unknown>`                                |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

|     % |    Time | Caller          | Location             |
| ----: | ------: | --------------- | -------------------- |
| 98.6% | 603.8ms | `map`           | `self-hosted:125:18` |
|  1.4% |   8.8ms | `js::RunScript` | `<unknown>`          |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|     % |    Time | Caller                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 99.9% | 600.9ms | `t.forceSimulation/h/<`                    | `./node_modules/d3/dist/d3.min.js:2:235751`                                                                 |
|  0.1% |   0.9ms | `js::Interpret(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|     % |    Time | Caller          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 99.7% | 593.9ms | `o`             | `./node_modules/d3/dist/d3.min.js:2:77004` |
|  0.3% |   2.0ms | `js::RunScript` | `<unknown>`                                |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231054`)

|      % |    Time | Caller                  | Location                                    |
| -----: | ------: | ----------------------- | ------------------------------------------- |
| 100.0% | 332.8ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|      % |    Time | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% | 257.4ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `forEach` (`self-hosted:107:22`)

|     % |    Time | Caller   | Location                                    |
| ----: | ------: | -------- | ------------------------------------------- |
| 99.2% | 201.5ms | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113`  |
|  4.7% |   9.5ms | `u`      | `./node_modules/d3/dist/d3.min.js:2:78514`  |
|  0.8% |   1.6ms | `g`      | `./node_modules/d3/dist/d3.min.js:2:223789` |
|  0.8% |   1.6ms | `p`      | `./node_modules/d3/dist/d3.min.js:2:223741` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|     % |    Time | Caller                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 81.6% | 135.1ms | `attr`                                     | `./node_modules/d3/dist/d3.min.js:2:25709`                                                                  |
| 14.7% |  24.3ms | `text`                                     | `./node_modules/d3/dist/d3.min.js:2:26408`                                                                  |
|  2.3% |   3.9ms | `js::Interpret(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  1.4% |   2.4ms | `remove`                                   | `./node_modules/d3/dist/d3.min.js:2:27077`                                                                  |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|     % |   Time | Caller                                     | Location                                                                                                    |
| ----: | -----: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 65.8% | 95.8ms | `chartLayouts`                             | `./workload.mjs:116:24`                                                                                     |
| 15.1% | 22.0ms | `h`                                        | `./node_modules/d3/dist/d3.min.js:2:12208`                                                                  |
|  7.8% | 11.4ms | `globalThis.buildAndRetainDom`             | `./workload.mjs:1:32`                                                                                       |
|  6.5% |  9.5ms | `chartBreakdowns`                          | `./workload.mjs:39:27`                                                                                      |
|  2.5% |  3.7ms | `js::Interpret(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

|      % |    Time | Caller    | Location             |
| -----: | ------: | --------- | -------------------- |
| 100.0% | 128.0ms | `forEach` | `self-hosted:107:22` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|      % |   Time | Caller | Location                                   |
| -----: | -----: | ------ | ------------------------------------------ |
| 100.0% | 98.6ms | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|     % |   Time | Caller | Location                                    |
| ----: | -----: | ------ | ------------------------------------------- |
| 56.6% | 54.2ms | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 43.4% | 41.6ms | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

|      % |   Time | Caller     | Location                                    |
| -----: | -----: | ---------- | ------------------------------------------- |
| 100.0% | 93.1ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

|     % |   Time | Caller                         | Location              |
| ----: | -----: | ------------------------------ | --------------------- |
| 97.5% | 78.8ms | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32` |
|  2.5% |  2.0ms | `js::RunScript`                | `<unknown>`           |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|     % |   Time | Caller                           | Location                                   |
| ----: | -----: | -------------------------------- | ------------------------------------------ |
| 91.6% | 70.8ms | `append`                         | `./node_modules/d3/dist/d3.min.js:2:26726` |
|  6.9% |  5.4ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |
|  1.4% |  1.1ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:201:13`                    |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

|     % |   Time | Caller                           | Location                                   |
| ----: | -----: | -------------------------------- | ------------------------------------------ |
| 31.7% | 23.0ms | `join`                           | `./node_modules/d3/dist/d3.min.js:2:24162` |
| 30.8% | 22.3ms | `globalThis.buildAndRetainDom/<` | `./workload.mjs:185:13`                    |
| 20.2% | 14.7ms | `globalThis.buildAndRetainDom`   | `./workload.mjs:1:32`                      |
| 10.3% |  7.4ms | `chartLayouts`                   | `./workload.mjs:116:24`                    |
|  7.0% |  5.1ms | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |

###### `js::gc::CellAllocator::AllocNurseryOrTenuredCell<(JS::TraceKind)0, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, unsigned long, js::gc::Heap, js::gc::AllocSite*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |   Time | Caller                                                                                                                                                | Location                                                                                                    |
| ----: | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 89.0% | 57.6ms | `js::gc::CellAllocator::NewObject<js::NativeObject, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, js::gc::Heap, JSClass const*, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 11.0% |  7.1ms | `js::gc::CellAllocator::NewObject<js::ArrayObject, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, js::gc::Heap, JSClass const*, js::gc::AllocSite*)`  | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e6a289c` (`<unknown>`)

|     % |   Time | Caller                 | Location    |
| ----: | -----: | ---------------------- | ----------- |
| 94.1% | 60.1ms | `Element.setAttribute` | `<unknown>` |
|  5.9% |  3.8ms | `JSRope::flatten`      | `<unknown>` |

###### `js::gc::CellAllocator::NewObject<js::NativeObject, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, js::gc::Heap, JSClass const*, js::gc::AllocSite*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                                                                                                                                                                                           | Location                                                                                                    |
| -----: | -----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 57.6ms | `js::gc::CellAllocator::NewCell<js::NativeObject, (js::AllowGC)1, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&>(JSContext*, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::NewCell<js::NativeObject, (js::AllowGC)1, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&>(JSContext*, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                                                                                                                                                                   | Location                                                                                                    |
| -----: | -----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 57.6ms | `JSContext::newCell<js::NativeObject, (js::AllowGC)1, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&>(js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/JSContext-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::GCRuntime::collectNursery(JS::GCOptions, JS::GCReason, js::gcstats::PhaseKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                             | Location                                                                                           |
| -----: | -----: | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| 100.0% | 53.8ms | `js::gc::GCRuntime::minorGC(JS::GCReason, js::gcstats::PhaseKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::GCRuntime::minorGC(JS::GCReason, js::gcstats::PhaseKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                                                                                                      | Location                                                                                                  |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 53.8ms | `js::gc::CellAllocator::RetryNurseryAlloc<(js::AllowGC)1>(JSContext*, JS::TraceKind, js::gc::AllocKind, unsigned long, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::RetryNurseryAlloc<(js::AllowGC)1>(JSContext*, JS::TraceKind, js::gc::AllocKind, unsigned long, js::gc::AllocSite*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                                                                                                                               | Location                                                                                                    |
| -----: | -----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 53.8ms | `js::gc::CellAllocator::AllocNurseryOrTenuredCell<(JS::TraceKind)0, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, unsigned long, js::gc::Heap, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::Nursery::collect(JS::GCOptions, JS::GCReason)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                                                   | Location                                                                                           |
| -----: | -----: | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 53.2ms | `js::gc::GCRuntime::collectNursery(JS::GCOptions, JS::GCReason, js::gcstats::PhaseKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::ArenaLists::refillFreeListAndAllocate(js::gc::AllocKind, js::gc::ShouldCheckThresholds, js::gc::StallAndRetry)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |   Time | Caller                                                                | Location                                                                                                  |
| ----: | -----: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 65.5% | 30.0ms | `js::gc::GCRuntime::refillFreeList(JS::Zone*, js::gc::AllocKind)`     | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 34.5% | 15.8ms | `js::gc::GCRuntime::refillFreeListInGC(JS::Zone*, js::gc::AllocKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56b49c` (`<unknown>`)

|     % |   Time | Caller     | Location                                    |
| ----: | -----: | ---------- | ------------------------------------------- |
| 70.8% | 32.0ms | `Minor GC` | `<unknown>`                                 |
| 28.5% | 12.9ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  0.7% |  0.3ms | `Gd`       | `./node_modules/d3/dist/d3.min.js:2:139995` |

###### `0x1a7f6e6b8830` (`<unknown>`)

|     % |   Time | Caller                     | Location                                   |
| ----: | -----: | -------------------------- | ------------------------------------------ |
| 94.9% | 39.4ms | `Document.createElementNS` | `<unknown>`                                |
|  5.1% |  2.1ms | `Ot/<`                     | `./node_modules/d3/dist/d3.min.js:2:16259` |

###### `0x1a7f6e5644f0` (`<unknown>`)

|      % |   Time | Caller | Location                                   |
| -----: | -----: | ------ | ------------------------------------------ |
| 100.0% | 41.1ms | `p`    | `./node_modules/d3/dist/d3.min.js:2:77576` |

###### `Minor GC` (`<unknown>`)

|     % |   Time | Caller                                     | Location                                                                                                    |
| ----: | -----: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 67.2% | 26.7ms | `Fc.visit`                                 | `./node_modules/d3/dist/d3.min.js:2:105681`                                                                 |
| 13.3% |  5.3ms | `js::Interpret(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  8.0% |  3.2ms | `js::RunScript`                            | `<unknown>`                                                                                                 |
|  6.5% |  2.6ms | `p`                                        | `./node_modules/d3/dist/d3.min.js:2:77576`                                                                  |
|  5.0% |  2.0ms | `t.geoPath`                                | `./node_modules/d3/dist/d3.min.js:2:244459`                                                                 |

###### `js::Nursery::doCollection(js::gc::AutoGCSession&, JS::GCOptions, JS::GCReason)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                              | Location                                                                                                |
| -----: | -----: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 38.3ms | `js::Nursery::collect(JS::GCOptions, JS::GCReason)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e6c2b8c` (`<unknown>`)

|     % |   Time | Caller                 | Location    |
| ----: | -----: | ---------------------- | ----------- |
| 98.0% | 34.8ms | `Element.setAttribute` | `<unknown>` |
|  2.0% |  0.7ms | `JSRope::flatten`      | `<unknown>` |

###### `js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                                                                                   | Location                                                                                                  |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 34.8ms | `js::gc::ArenaLists::refillFreeListAndAllocate(js::gc::AllocKind, js::gc::ShouldCheckThresholds, js::gc::StallAndRetry)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56e008` (`<unknown>`)

|     % |   Time | Caller     | Location                                    |
| ----: | -----: | ---------- | ------------------------------------------- |
| 55.2% | 18.8ms | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 44.8% | 15.2ms | `forEach`  | `self-hosted:107:22`                        |

###### `js::gc::GCRuntime::refillFreeList(JS::Zone*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                                                           | Location                                                                                                  |
| -----: | -----: | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 30.0ms | `js::gc::CellAllocator::AllocTenuredCellUnchecked<(js::AllowGC)1>(JS::Zone*, js::gc::AllocKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::AllocTenuredCellUnchecked<(js::AllowGC)1>(JS::Zone*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |   Time | Caller                                                                                                  | Location                                                                                                  |
| ----: | -----: | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 75.0% | 22.5ms | `js::gc::CellAllocator::AllocTenuredCell<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)`                | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 25.0% |  7.5ms | `js::gc::CellAllocator::AllocTenuredCellForNurseryAlloc<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56739c` (`<unknown>`)

|      % |   Time | Caller | Location                                   |
| -----: | -----: | ------ | ------------------------------------------ |
| 100.0% | 26.8ms | `p`    | `./node_modules/d3/dist/d3.min.js:2:77576` |

###### `js::gc::TenuringTracer::collectToObjectFixedPoint()` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                                           | Location                                                                                                |
| -----: | -----: | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% | 25.5ms | `js::Nursery::doCollection(js::gc::AutoGCSession&, JS::GCOptions, JS::GCReason)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::AllocTenuredCell<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                                                                                                                   | Location                                                                                                    |
| -----: | -----: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 22.5ms | `js::gc::CellAllocator::NewTenuredCell<js::DictionaryShape, (js::AllowGC)1, JS::Handle<js::NativeObject*>&>(JSContext*, JS::Handle<js::NativeObject*>&)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::NewTenuredCell<js::DictionaryShape, (js::AllowGC)1, JS::Handle<js::NativeObject*>&>(JSContext*, JS::Handle<js::NativeObject*>&)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                                                                                                            | Location                                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 22.5ms | `js::gc::CellAllocator::NewCell<js::DictionaryShape, (js::AllowGC)1, JS::Handle<js::NativeObject*>&>(JSContext*, JS::Handle<js::NativeObject*>&)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::NewCell<js::DictionaryShape, (js::AllowGC)1, JS::Handle<js::NativeObject*>&>(JSContext*, JS::Handle<js::NativeObject*>&)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                                                                                    | Location                                                                                                    |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 22.5ms | `JSContext::newCell<js::DictionaryShape, (js::AllowGC)1, JS::Handle<js::NativeObject*>&>(JS::Handle<js::NativeObject*>&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/JSContext-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e6b504c` (`<unknown>`)

|      % |   Time | Caller                    | Location    |
| -----: | -----: | ------------------------- | ----------- |
| 100.0% | 21.8ms | `Array.prototype.unshift` | `<unknown>` |

###### `0x1a7f6e564ec8` (`<unknown>`)

|      % |   Time | Caller                        | Location    |
| -----: | -----: | ----------------------------- | ----------- |
| 100.0% | 21.2ms | `Baseline script compilation` | `<unknown>` |

###### `js::gc::TenuringTracer::promoteObjectSlow(JSObject*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                             | Location                                                                                                 |
| -----: | -----: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 17.8ms | `js::gc::TenuringTracer::promoteObject(JSObject*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::promoteObject(JSObject*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                         | Location                                                                                                 |
| -----: | -----: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 17.8ms | `js::gc::TenuringTracer::traverse(JS::Value*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::traverse(JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Caller                                                       | Location                                                                                                 |
| -----: | -----: | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 17.8ms | `js::gc::TenuringTracer::traceSlots(JS::Value*, JS::Value*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56b964` (`<unknown>`)

|     % |   Time | Caller   | Location                                    |
| ----: | -----: | -------- | ------------------------------------------- |
| 64.8% | 10.8ms | `Jh`     | `./node_modules/d3/dist/d3.min.js:2:131218` |
| 35.2% |  5.8ms | `lineTo` | `./node_modules/d3/dist/d3.min.js:2:87235`  |

###### `0x1a7f6e569ec4` (`<unknown>`)

|     % |   Time | Caller                   | Location    |
| ----: | -----: | ------------------------ | ----------- |
| 93.6% | 15.1ms | `Ion script compilation` | `<unknown>` |
|  6.4% |  1.0ms | `AddMarkerToBuffer`      | `<unknown>` |

###### `0x1a7f6e756128` (`<unknown>`)

|      % |   Time | Caller          | Location                                    |
| -----: | -----: | --------------- | ------------------------------------------- |
| 100.0% | 16.0ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `0x1a7f6e5694a4` (`<unknown>`)

|      % |   Time | Caller | Location                                   |
| -----: | -----: | ------ | ------------------------------------------ |
| 100.0% | 14.3ms | `p`    | `./node_modules/d3/dist/d3.min.js:2:77576` |

###### `0x1a7f6e56e3b4` (`<unknown>`)

|     % |  Time | Caller          | Location                                    |
| ----: | ----: | --------------- | ------------------------------------------- |
| 48.8% | 5.9ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
| 37.1% | 4.5ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 14.1% | 1.7ms | `hv/w/<`        | `./node_modules/d3/dist/d3.min.js:2:165814` |

###### `0x1a7f6e56b41c` (`<unknown>`)

|      % |   Time | Caller | Location                                   |
| -----: | -----: | ------ | ------------------------------------------ |
| 100.0% | 11.9ms | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `0x1a7f6e56e368` (`<unknown>`)

|     % |  Time | Caller       | Location                                    |
| ----: | ----: | ------------ | ------------------------------------------- |
| 87.6% | 7.6ms | `Fc.visit`   | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 12.4% | 1.1ms | `eachBefore` | `./node_modules/d3/dist/d3.min.js:2:141754` |

###### `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push_mut` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs`)

|      % |  Time | Caller                                                                                                                                                            | Location                                                                                |
| -----: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% | 8.6ms | `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs` |

###### `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs`)

|     % |  Time | Caller                                                             | Location                                                                                                                              |
| ----: | ----: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| 52.0% | 4.5ms | `<style::values::specified::svg_path::PathParser>::parse_line_abs` | `git:github.com/mozilla-firefox/firefox:servo/components/style/values/specified/svg_path.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 48.0% | 4.2ms | `<style::values::specified::svg_path::PathParser>::parse_moveto`   | `git:github.com/mozilla-firefox/firefox:servo/components/style/values/specified/svg_path.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e5d9008` (`<unknown>`)

|      % |  Time | Caller                         | Location    |
| -----: | ----: | ------------------------------ | ----------- |
| 100.0% | 8.0ms | `[TypedArray].prototype.slice` | `<unknown>` |

###### `0x1a7f6e72e3d0` (`<unknown>`)

|      % |  Time | Caller                 | Location    |
| -----: | ----: | ---------------------- | ----------- |
| 100.0% | 7.1ms | `set Node.textContent` | `<unknown>` |

###### `0x1a7f6e564388` (`<unknown>`)

|     % |  Time | Caller            | Location                                   |
| ----: | ----: | ----------------- | ------------------------------------------ |
| 76.2% | 5.4ms | `chartBreakdowns` | `./workload.mjs:39:27`                     |
| 23.8% | 1.7ms | `Yt`              | `./node_modules/d3/dist/d3.min.js:2:16505` |

###### `isNaN` (`self-hosted:2646:22`)

|      % |  Time | Caller     | Location                                    |
| -----: | ----: | ---------- | ------------------------------------------- |
| 100.0% | 6.9ms | `Fc.cover` | `./node_modules/d3/dist/d3.min.js:2:103436` |

###### `0x1a7f6e5b8094` (`<unknown>`)

|      % |  Time | Caller | Location                                    |
| -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 6.7ms | `Jh`   | `./node_modules/d3/dist/d3.min.js:2:131218` |

###### `core::ptr::write::<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % |  Time | Caller                                                                                                                                                                | Location                                                                                |
| -----: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% | 6.6ms | `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push_mut` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs` |

###### `next` (`self-hosted:354:27`)

|     % |  Time | Caller | Location                                  |
| ----: | ----: | ------ | ----------------------------------------- |
| 64.1% | 3.5ms | `J`    | `./node_modules/d3/dist/d3.min.js:2:8205` |
| 35.9% | 1.9ms | `t`    | `./node_modules/d3/dist/d3.min.js:2:4909` |

###### `from` (`self-hosted:475:19`)

|     % |  Time | Caller        | Location                                    |
| ----: | ----: | ------------- | ------------------------------------------- |
| 62.9% | 2.1ms | `Ag/l.domain` | `./node_modules/d3/dist/d3.min.js:2:155179` |
| 37.1% | 1.3ms | `t`           | `./node_modules/d3/dist/d3.min.js:2:4909`   |

###### `core::ptr::drop_glue::<hashbrown::raw::RawTable<(selectors::tree::OpaqueElement, i32)>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % |  Time | Caller                                                                                                            | Location                                                                               |
| -----: | ----: | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `core::ptr::drop_glue::<hashbrown::map::HashMap<selectors::tree::OpaqueElement, i32, rustc_hash::FxBuildHasher>>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs` |

###### `core::ptr::drop_glue::<hashbrown::map::HashMap<selectors::tree::OpaqueElement, i32, rustc_hash::FxBuildHasher>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % |  Time | Caller                                                                   | Location                                                                               |
| -----: | ----: | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `core::ptr::drop_glue::<selectors::nth_index_cache::NthIndexCacheInner>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs` |

###### `core::ptr::drop_glue::<selectors::nth_index_cache::NthIndexCacheInner>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % |  Time | Caller                                                              | Location                                                                               |
| -----: | ----: | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `core::ptr::drop_glue::<selectors::nth_index_cache::NthIndexCache>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs` |

###### `core::ptr::drop_glue::<selectors::nth_index_cache::NthIndexCache>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % |  Time | Caller                                                       | Location                                                                               |
| -----: | ----: | ------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `core::ptr::drop_glue::<selectors::context::SelectorCaches>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs` |

###### `core::ptr::drop_glue::<selectors::context::SelectorCaches>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % |  Time | Caller                                                                                                | Location                                                                                                             |
| -----: | ----: | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `style::dom_apis::query_selector::<style::gecko::wrapper::GeckoElement, style::dom_apis::QueryFirst>` | `git:github.com/mozilla-firefox/firefox:servo/components/style/dom_apis.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `alloc::alloc::realloc_nonnull` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/alloc.rs`)

|      % |  Time | Caller                                      | Location                                                                              |
| -----: | ----: | ------------------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `<alloc::alloc::Global>::grow_impl_runtime` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/alloc.rs` |

###### `<alloc::alloc::Global>::grow_impl_runtime` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/alloc.rs`)

|      % |  Time | Caller                              | Location                                                                              |
| -----: | ----: | ----------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `<alloc::alloc::Global>::grow_impl` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/alloc.rs` |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `nsThread::ProcessNextEvent(bool, bool*)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThread.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |  Time | Callee                                                                                                 | Location                                                                                                        |
| ----: | ----: | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| 99.8% | 2.03s | `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()`             | `git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  0.1% | 2.8ms | `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_0>::Run()`             | `git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| <0.1% | 0.5ms | `{virtual override thunk({offset(-8)}, nsBaseAppShell::OnProcessNextEvent(nsIThreadInternal*, bool))}` | `git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`       |

###### `NS_ProcessNextEvent(nsIThread*, bool)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Callee                                    | Location                                                                                                     |
| -----: | ----: | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 100.0% | 2.03s | `nsThread::ProcessNextEvent(bool, bool*)` | `git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThread.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::ipc::MessagePump::Run(base::MessagePump::Delegate*)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessagePump.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Callee                                  | Location                                                                                                          |
| -----: | ----: | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `NS_ProcessNextEvent(nsIThread*, bool)` | `git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `MessageLoop::RunInternal()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Callee                                                         | Location                                                                                                           |
| -----: | ----: | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 2.03s | `mozilla::ipc::MessagePump::Run(base::MessagePump::Delegate*)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessagePump.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`         |
| 100.0% | 2.03s | `XRE_RunAppShell()`                                            | `git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `MessageLoop::RunHandler()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Callee                       | Location                                                                                                                |
| -----: | ----: | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `MessageLoop::RunInternal()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `MessageLoop::Run()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Callee                      | Location                                                                                                                |
| -----: | ----: | --------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `MessageLoop::RunHandler()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `nsBaseAppShell::Run()` (`git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Callee               | Location                                                                                                                |
| -----: | ----: | -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `MessageLoop::Run()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `nsAppShell::Run()` (`git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Callee                  | Location                                                                                                    |
| -----: | ----: | ----------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `nsBaseAppShell::Run()` | `git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `XRE_RunAppShell()` (`git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Callee              | Location                                                                                                    |
| -----: | ----: | ------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `nsAppShell::Run()` | `git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `XRE_InitChildProcess(int, char**, XREChildData const*)` (`git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Callee               | Location                                                                                                                |
| -----: | ----: | -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `MessageLoop::Run()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `XRE_InitChildProcess` (`<unknown>`)

|      % |  Time | Callee                                                   | Location                                                                                                           |
| -----: | ----: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% | 2.03s | `XRE_InitChildProcess(int, char**, XREChildData const*)` | `git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `main` (`git:github.com/mozilla-firefox/firefox:browser/app/nsBrowserApp.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Callee                 | Location    |
| -----: | ----: | ---------------------- | ----------- |
| 100.0% | 2.03s | `XRE_InitChildProcess` | `<unknown>` |

###### `fun_276d0` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee | Location                                                                                                       |
| -----: | ----: | ------ | -------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `main` | `git:github.com/mozilla-firefox/firefox:browser/app/nsBrowserApp.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `_libc_start_main` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % |  Time | Callee      | Location                                  |
| -----: | ----: | ----------- | ----------------------------------------- |
| 100.0% | 2.03s | `fun_276d0` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `_start` (`file:///opt/firefox/firefox-bin`)

|      % |  Time | Callee             | Location                                  |
| -----: | ----: | ------------------ | ----------------------------------------- |
| 100.0% | 2.03s | `_libc_start_main` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |  Time | Callee                                                                | Location                                                                                                                                                                                  |
| ----: | ----: | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 99.9% | 2.03s | `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` | `s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:` |
|  0.1% | 2.8ms | `PFOGTransport::Msg_FlushFOGData`                                     | `<unknown>`                                                                                                                                                                               |

###### `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Callee                                                                                                        | Location                                                                                                      |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Callee                                                                                                                                                 | Location                                                                                                      |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::ipc::MessageChannel::MessageTask::Run()` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Callee                                                                                                                     | Location                                                                                                      |
| -----: | ----: | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |  Time | Callee                                             | Location                                                                                                      |
| -----: | ----: | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03s | `mozilla::ipc::MessageChannel::MessageTask::Run()` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `receiveMessage` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23`)

|     % |  Time | Callee             | Location                                                                           |
| ----: | ----: | ------------------ | ---------------------------------------------------------------------------------- |
| 99.9% | 2.02s | `executeScript`    | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22` |
|  0.1% | 1.2ms | `json.deserialize` | `chrome://remote/content/marionette/json.sys.mjs:243:29`                           |

###### `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`)

|      % |  Time | Callee                                                                                                                                       | Location                                                                                                    |
| -----: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.02s | `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`)

|      % |  Time | Callee                                                                                                                                       | Location                                                                                                    |
| -----: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.02s | `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`)

|      % |  Time | Callee             | Location                                                    |
| -----: | ----: | ------------------ | ----------------------------------------------------------- |
| 100.0% | 2.02s | `evaluate.sandbox` | `chrome://remote/content/marionette/evaluate.sys.mjs:77:29` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235656`)

|     % |    Time | Callee    | Location              |
| ----: | ------: | --------- | --------------------- |
| 99.8% | 954.4ms | `forEach` | `self-hosted:2503:20` |

###### `forEach` (`self-hosted:2503:20`)

|     % |    Time | Callee                  | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 98.8% | 943.0ms | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235751`)

|     % |    Time | Callee                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 63.7% | 600.9ms | `f`                                        | `./node_modules/d3/dist/d3.min.js:2:233501`                                                                 |
| 35.3% | 332.8ms | `a`                                        | `./node_modules/d3/dist/d3.min.js:2:231054`                                                                 |
|  0.6% |   5.4ms | `l`                                        | `./node_modules/d3/dist/d3.min.js:2:232151`                                                                 |
|  0.3% |   3.1ms | `$c`                                       | `./node_modules/d3/dist/d3.min.js:2:102050`                                                                 |
|  0.1% |   0.9ms | `js::RunScript(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|     % |    Time | Callee           | Location                                    |
| ----: | ------: | ---------------- | ------------------------------------------- |
| 33.6% | 257.4ms | `h`              | `./node_modules/d3/dist/d3.min.js:2:233933` |
| 12.1% |  93.1ms | `g`              | `./node_modules/d3/dist/d3.min.js:2:231215` |
|  7.7% |  59.1ms | `Cc`             | `./node_modules/d3/dist/d3.min.js:2:101921` |
|  3.5% |  26.7ms | `Minor GC`       | `<unknown>`                                 |
|  2.5% |  18.8ms | `0x1a7f6e56e008` | `<unknown>`                                 |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223550`)

|     % |    Time | Callee                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 89.2% | 598.6ms | `i`                                        | `./node_modules/d3/dist/d3.min.js:2:76807`                                                                  |
|  6.5% |  43.3ms | `h`                                        | `./node_modules/d3/dist/d3.min.js:2:223199`                                                                 |
|  2.5% |  16.6ms | `js::RunScript`                            | `<unknown>`                                                                                                 |
|  0.7% |   4.6ms | `J`                                        | `./node_modules/d3/dist/d3.min.js:2:8205`                                                                   |
|  0.5% |   3.5ms | `js::RunScript(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `map` (`self-hosted:125:18`)

|     % |    Time | Callee                               | Location                                    |
| ----: | ------: | ------------------------------------ | ------------------------------------------- |
| 97.5% | 603.8ms | `iu/i/<`                             | `./node_modules/d3/dist/d3.min.js:2:76982`  |
|  1.4% |   8.8ms | `js::RunScript`                      | `<unknown>`                                 |
|  0.6% |   3.9ms | `globalThis.buildAndRetainDom/rows<` | `./workload.mjs:11:29`                      |
|  0.3% |   1.6ms | `t.contourDensity/d/<`               | `./node_modules/d3/dist/d3.min.js:2:223701` |
|  0.2% |   1.1ms | `0x1a7f6e564308`                     | `<unknown>`                                 |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

|     % |    Time | Callee                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 96.4% | 593.3ms | `map`                                      | `self-hosted:125:18`                                                                                        |
|  1.9% |  11.4ms | `js::RunScript(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  1.3% |   8.0ms | `js::RunScript`                            | `<unknown>`                                                                                                 |
|  0.4% |   2.6ms | `Array.prototype.sort`                     | `<unknown>`                                                                                                 |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

|     % |    Time | Callee           | Location                                   |
| ----: | ------: | ---------------- | ------------------------------------------ |
| 96.9% | 593.9ms | `iu/o/<`         | `./node_modules/d3/dist/d3.min.js:2:77113` |
|  2.0% |  11.9ms | `0x1a7f6e56b41c` | `<unknown>`                                |
|  0.5% |   2.8ms | `0x1a7f6e56b0bc` | `<unknown>`                                |
|  0.3% |   2.0ms | `js::RunScript`  | `<unknown>`                                |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

|     % |    Time | Callee          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 99.7% | 610.6ms | `o`             | `./node_modules/d3/dist/d3.min.js:2:77004` |
|  0.3% |   2.0ms | `js::RunScript` | `<unknown>`                                |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|     % |    Time | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 86.7% | 521.6ms | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  9.0% |  54.2ms | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  3.4% |  20.7ms | `$c`            | `./node_modules/d3/dist/d3.min.js:2:102050` |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|     % |    Time | Callee           | Location                                   |
| ----: | ------: | ---------------- | ------------------------------------------ |
| 33.8% | 201.5ms | `forEach`        | `self-hosted:107:22`                       |
|  5.1% |  30.2ms | `au`             | `./node_modules/d3/dist/d3.min.js:2:79110` |
|  0.6% |   3.7ms | `0x1a7f6e5b2230` | `<unknown>`                                |
|  0.3% |   1.8ms | `0x1a7f6e5b58cc` | `<unknown>`                                |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231054`)

|     % |    Time | Callee           | Location                                    |
| ----: | ------: | ---------------- | ------------------------------------------- |
| 73.5% | 244.6ms | `Fc.visit`       | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 13.4% |  44.8ms | `$c`             | `./node_modules/d3/dist/d3.min.js:2:102050` |
| 12.5% |  41.6ms | `Fc.visitAfter`  | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  0.6% |   1.9ms | `0x1a7f6e5bb45c` | `<unknown>`                                 |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|    % |  Time | Callee           | Location    |
| ---: | ----: | ---------------- | ----------- |
| 0.3% | 0.9ms | `0x1a7f6e5d6734` | `<unknown>` |

###### `forEach` (`self-hosted:107:22`)

|     % |    Time | Callee           | Location                                    |
| ----: | ------: | ---------------- | ------------------------------------------- |
| 63.0% | 128.0ms | `p`              | `./node_modules/d3/dist/d3.min.js:2:77576`  |
|  7.5% |  15.2ms | `0x1a7f6e56e008` | `<unknown>`                                 |
|  3.0% |   6.2ms | `iu/u/<`         | `./node_modules/d3/dist/d3.min.js:2:78541`  |
|  0.8% |   1.6ms | `0x1a7f6e564308` | `<unknown>`                                 |
|  0.8% |   1.6ms | `g`              | `./node_modules/d3/dist/d3.min.js:2:223789` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|     % |   Time | Callee           | Location                                   |
| ----: | -----: | ---------------- | ------------------------------------------ |
| 59.5% | 98.6ms | `hn/<`           | `./node_modules/d3/dist/d3.min.js:2:18176` |
| 21.4% | 35.5ms | `sn/<`           | `./node_modules/d3/dist/d3.min.js:2:18042` |
| 16.1% | 26.7ms | `zn/<`           | `./node_modules/d3/dist/d3.min.js:2:19664` |
|  0.8% |  1.3ms | `0x1a7f6e56bc44` | `<unknown>`                                |
|  0.7% |  1.1ms | `In`             | `./node_modules/d3/dist/d3.min.js:2:20104` |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|     % |    Time | Callee                        | Location                                   |
| ----: | ------: | ----------------------------- | ------------------------------------------ |
| 92.9% | 135.1ms | `each`                        | `./node_modules/d3/dist/d3.min.js:2:25558` |
|  4.0% |   5.9ms | `It`                          | `./node_modules/d3/dist/d3.min.js:2:16093` |
|  1.7% |   2.5ms | `hn`                          | `./node_modules/d3/dist/d3.min.js:2:18155` |
|  1.4% |   2.0ms | `Baseline script compilation` | `<unknown>`                                |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

|     % |   Time | Callee                    | Location                                   |
| ----: | -----: | ------------------------- | ------------------------------------------ |
| 32.1% | 41.1ms | `0x1a7f6e5644f0`          | `<unknown>`                                |
| 20.9% | 26.8ms | `0x1a7f6e56739c`          | `<unknown>`                                |
| 17.0% | 21.8ms | `Array.prototype.unshift` | `<unknown>`                                |
| 11.2% | 14.3ms | `0x1a7f6e5694a4`          | `<unknown>`                                |
|  6.5% |  8.3ms | `iu/o/<`                  | `./node_modules/d3/dist/d3.min.js:2:78140` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|     % |   Time | Callee                                        | Location                                    |
| ----: | -----: | --------------------------------------------- | ------------------------------------------- |
| 65.1% | 64.2ms | `Element.setAttribute`                        | `<unknown>`                                 |
| 26.3% | 25.9ms | `a`                                           | `./node_modules/d3/dist/d3.min.js:2:244493` |
|  6.2% |  6.1ms | `f`                                           | `./node_modules/d3/dist/d3.min.js:2:218226` |
|  1.6% |  1.5ms | `js::RunScript`                               | `<unknown>`                                 |
|  0.9% |  0.8ms | `globalThis.buildAndRetainDom/chartLayouts/<` | `./workload.mjs:134:23`                     |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|     % |   Time | Callee           | Location                                    |
| ----: | -----: | ---------------- | ------------------------------------------- |
| 27.4% | 26.2ms | `l`              | `./node_modules/d3/dist/d3.min.js:2:233696` |
| 16.7% | 16.0ms | `0x1a7f6e756128` | `<unknown>`                                 |
| 10.4% | 10.0ms | `Cc`             | `./node_modules/d3/dist/d3.min.js:2:101921` |
|  6.1% |  5.9ms | `0x1a7f6e56e3b4` | `<unknown>`                                 |
|  5.8% |  5.6ms | `0x1a7f6e56e448` | `<unknown>`                                 |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

|     % |   Time | Callee                                     | Location                                                                                                    |
| ----: | -----: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 57.2% | 46.2ms | `h`                                        | `./node_modules/d3/dist/d3.min.js:2:12208`                                                                  |
| 21.4% | 17.3ms | `globalThis.buildAndRetainDom/<`           | `./workload.mjs:201:13`                                                                                     |
|  9.5% |  7.7ms | `globalThis.buildAndRetainDom/<`           | `./workload.mjs:195:13`                                                                                     |
|  7.1% |  5.8ms | `js::RunScript`                            | `<unknown>`                                                                                                 |
|  4.8% |  3.9ms | `js::RunScript(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|     % |   Time | Callee           | Location                                   |
| ----: | -----: | ---------------- | ------------------------------------------ |
| 84.5% | 65.2ms | `append/<`       | `./node_modules/d3/dist/d3.min.js:2:26793` |
|  6.9% |  5.4ms | `jt/<`           | `./node_modules/d3/dist/d3.min.js:2:16602` |
|  2.3% |  1.8ms | `0x1a7f6e6999e0` | `<unknown>`                                |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

|     % |   Time | Callee   | Location                                   |
| ----: | -----: | -------- | ------------------------------------------ |
| 97.7% | 70.8ms | `select` | `./node_modules/d3/dist/d3.min.js:2:22328` |
|  2.3% |  1.7ms | `Yt`     | `./node_modules/d3/dist/d3.min.js:2:16505` |

###### `js::gc::CellAllocator::AllocNurseryOrTenuredCell<(JS::TraceKind)0, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, unsigned long, js::gc::Heap, js::gc::AllocSite*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |   Time | Callee                                                                                                                                      | Location                                                                                                  |
| ----: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 83.1% | 53.8ms | `js::gc::CellAllocator::RetryNurseryAlloc<(js::AllowGC)1>(JSContext*, JS::TraceKind, js::gc::AllocKind, unsigned long, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 16.0% | 10.3ms | `js::gc::CellAllocator::AllocTenuredCellForNurseryAlloc<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)`                                     | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  1.0% |  0.6ms | `js::Nursery::tryAllocateCell(js::gc::AllocSite*, unsigned long, JS::TraceKind)`                                                            | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e6a289c` (`<unknown>`)

|      % |   Time | Callee                                                                                                                                                                             | Location                                                                                                        |
| -----: | -----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 100.0% | 63.9ms | `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` | `git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::NewObject<js::NativeObject, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, js::gc::Heap, JSClass const*, js::gc::AllocSite*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Callee                                                                                                                                                               | Location                                                                                                    |
| -----: | -----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 57.6ms | `js::gc::CellAllocator::AllocNurseryOrTenuredCell<(JS::TraceKind)0, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, unsigned long, js::gc::Heap, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::NewCell<js::NativeObject, (js::AllowGC)1, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&>(JSContext*, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Callee                                                                                                                                                | Location                                                                                                    |
| -----: | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 57.6ms | `js::gc::CellAllocator::NewObject<js::NativeObject, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, js::gc::Heap, JSClass const*, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::GCRuntime::collectNursery(JS::GCOptions, JS::GCReason, js::gcstats::PhaseKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |   Time | Callee                                                 | Location                                                                                                |
| ----: | -----: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 98.9% | 53.2ms | `js::Nursery::collect(JS::GCOptions, JS::GCReason)`    | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  1.1% |  0.6ms | `js::gc::GCRuntime::startBackgroundFreeAfterMinorGC()` | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |

###### `js::gc::GCRuntime::minorGC(JS::GCReason, js::gcstats::PhaseKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Callee                                                                                   | Location                                                                                           |
| -----: | -----: | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% | 53.8ms | `js::gc::GCRuntime::collectNursery(JS::GCOptions, JS::GCReason, js::gcstats::PhaseKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::RetryNurseryAlloc<(js::AllowGC)1>(JSContext*, JS::TraceKind, js::gc::AllocKind, unsigned long, js::gc::AllocSite*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Callee                                                             | Location                                                                                           |
| -----: | -----: | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| 100.0% | 53.8ms | `js::gc::GCRuntime::minorGC(JS::GCReason, js::gcstats::PhaseKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::Nursery::collect(JS::GCOptions, JS::GCReason)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |   Time | Callee                                                                                   | Location                                                                                                |
| ----: | -----: | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 72.1% | 38.3ms | `js::Nursery::doCollection(js::gc::AutoGCSession&, JS::GCOptions, JS::GCReason)`         | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 25.1% | 13.4ms | `JSRuntime::commitPendingWrapperPreservations()`                                         | `git:github.com/mozilla-firefox/firefox:js/src/vm/Runtime.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  2.7% |  1.5ms | `js::gc::GCRuntime::callNurseryCollectionCallbacks(JS::GCNurseryProgress, JS::GCReason)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |

###### `js::gc::ArenaLists::refillFreeListAndAllocate(js::gc::AllocKind, js::gc::ShouldCheckThresholds, js::gc::StallAndRetry)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |   Time | Callee                                                                                                               | Location                                                                                                  |
| ----: | -----: | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 75.9% | 34.8ms | `js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind)`                                                         | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |
| 16.2% |  7.4ms | `js::gc::GCRuntime::allocateArena(js::gc::ArenaChunk*, JS::Zone*, js::gc::AllocKind, js::gc::ShouldCheckThresholds)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  7.9% |  3.6ms | `js::AutoLockGCBgAlloc::~AutoLockGCBgAlloc()`                                                                        | `git:github.com/mozilla-firefox/firefox:js/src/gc/GCLock.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |

###### `0x1a7f6e56b49c` (`<unknown>`)

|      % |   Time | Callee                                                                                                           | Location                                                                                                    |
| -----: | -----: | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 45.3ms | `js::NewPlainObjectOptimizedFallback(JSContext*, JS::Handle<js::SharedShape*>, js::gc::AllocKind, js::gc::Heap)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e6b8830` (`<unknown>`)

|      % |   Time | Callee                                                                                                                  | Location                                                                                                                                                                                        |
| -----: | -----: | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 41.6ms | `mozilla::dom::Document_Binding::createElementNS(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` | `s3:gecko-generated-sources:5225ad27dfbbae3a857d459d1ce72249a056d6a5cbe9a1819da2f642c9ed3ca580bf172d7e6a812bcb9d214707ffd2facc4e5403c4fccb5d8fdf1a37948e53df/dom/bindings/DocumentBinding.cpp:` |

###### `0x1a7f6e5644f0` (`<unknown>`)

|      % |   Time | Callee                                                                                                            | Location                                                                                                     |
| -----: | -----: | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 100.0% | 41.1ms | `js::AddOrUpdateSparseElementHelper(JSContext*, JS::Handle<js::NativeObject*>, int, JS::Handle<JS::Value>, bool)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `Minor GC` (`<unknown>`)

|     % |   Time | Callee           | Location    |
| ----: | -----: | ---------------- | ----------- |
| 80.5% | 32.0ms | `0x1a7f6e56b49c` | `<unknown>` |
|  8.0% |  3.2ms | `0x1a7f6e56774c` | `<unknown>` |
|  6.5% |  2.6ms | `0x1a7f6e56b1ac` | `<unknown>` |
|  5.0% |  2.0ms | `0x1a7f6e569894` | `<unknown>` |

###### `js::Nursery::doCollection(js::gc::AutoGCSession&, JS::GCOptions, JS::GCReason)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |   Time | Callee                                                                     | Location                                                                                                 |
| ----: | -----: | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 66.6% | 25.5ms | `js::gc::TenuringTracer::collectToObjectFixedPoint()`                      | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 22.1% |  8.5ms | `js::Nursery::traceRoots(js::gc::AutoGCSession&, js::gc::TenuringTracer&)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`  |
| 11.3% |  4.3ms | `js::Nursery::sweep()`                                                     | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`  |

###### `0x1a7f6e6c2b8c` (`<unknown>`)

|      % |   Time | Callee                                                                                                                                                                             | Location                                                                                                        |
| -----: | -----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 100.0% | 35.5ms | `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` | `git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::GCRuntime::refillFreeList(JS::Zone*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Callee                                                                                                                   | Location                                                                                                  |
| -----: | -----: | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 30.0ms | `js::gc::ArenaLists::refillFreeListAndAllocate(js::gc::AllocKind, js::gc::ShouldCheckThresholds, js::gc::StallAndRetry)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::AllocTenuredCellUnchecked<(js::AllowGC)1>(JS::Zone*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Callee                                                            | Location                                                                                                  |
| -----: | -----: | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 30.0ms | `js::gc::GCRuntime::refillFreeList(JS::Zone*, js::gc::AllocKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56739c` (`<unknown>`)

|      % |   Time | Callee                                                                                        | Location                                                                                                    |
| -----: | -----: | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 26.8ms | `js::DelElemOperation<true>(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, bool*)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::collectToObjectFixedPoint()` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |   Time | Callee                                           | Location                                                                                                 |
| ----: | -----: | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 69.8% | 17.8ms | `js::gc::TenuringTracer::traceObject(JSObject*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 30.2% |  7.7ms | `js::gc::Cell::isTenured() const`                | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`       |

###### `js::gc::CellAllocator::AllocTenuredCell<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Callee                                                                                           | Location                                                                                                  |
| -----: | -----: | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 22.5ms | `js::gc::CellAllocator::AllocTenuredCellUnchecked<(js::AllowGC)1>(JS::Zone*, js::gc::AllocKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::NewTenuredCell<js::DictionaryShape, (js::AllowGC)1, JS::Handle<js::NativeObject*>&>(JSContext*, JS::Handle<js::NativeObject*>&)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Callee                                                                                   | Location                                                                                                  |
| -----: | -----: | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% | 22.5ms | `js::gc::CellAllocator::AllocTenuredCell<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::NewCell<js::DictionaryShape, (js::AllowGC)1, JS::Handle<js::NativeObject*>&>(JSContext*, JS::Handle<js::NativeObject*>&)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Callee                                                                                                                                                   | Location                                                                                                    |
| -----: | -----: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 22.5ms | `js::gc::CellAllocator::NewTenuredCell<js::DictionaryShape, (js::AllowGC)1, JS::Handle<js::NativeObject*>&>(JSContext*, JS::Handle<js::NativeObject*>&)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e6b504c` (`<unknown>`)

|      % |   Time | Callee                                                | Location                                                                                                   |
| -----: | -----: | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 100.0% | 21.8ms | `array_unshift(JSContext*, unsigned int, JS::Value*)` | `git:github.com/mozilla-firefox/firefox:js/src/builtin/Array.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e564ec8` (`<unknown>`)

|      % |   Time | Callee                                                                                                  | Location                                                                                                     |
| -----: | -----: | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 100.0% | 21.2ms | `js::jit::BaselineCompileFromBaselineInterpreter(JSContext*, js::jit::BaselineFrame*, unsigned char**)` | `git:github.com/mozilla-firefox/firefox:js/src/jit/BaselineJIT.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::promoteObjectSlow(JSObject*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % |   Time | Callee                                                                                 | Location                                                                                                 |
| ----: | -----: | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 88.8% | 15.8ms | `js::gc::TenuringTracer::alloc<JSObject>(JS::Zone*, js::gc::AllocKind, js::gc::Cell*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 11.2% |  2.0ms | `js::gc::Cell::nurseryZone() const`                                                    | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`       |

###### `js::gc::TenuringTracer::promoteObject(JSObject*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Callee                                                 | Location                                                                                                 |
| -----: | -----: | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 17.8ms | `js::gc::TenuringTracer::promoteObjectSlow(JSObject*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::traverse(JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % |   Time | Callee                                             | Location                                                                                                 |
| -----: | -----: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% | 17.8ms | `js::gc::TenuringTracer::promoteObject(JSObject*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56b964` (`<unknown>`)

|      % |   Time | Callee                                                   | Location                                                                                                    |
| -----: | -----: | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 16.6ms | `js::NumberToString<(js::AllowGC)1>(JSContext*, double)` | `git:github.com/mozilla-firefox/firefox:js/src/builtin/Number.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e569ec4` (`<unknown>`)

|      % |   Time | Callee                                                                             | Location                                                                                             |
| -----: | -----: | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% | 16.1ms | `js::jit::IonCompileScriptForBaselineAtEntry(JSContext*, js::jit::BaselineFrame*)` | `git:github.com/mozilla-firefox/firefox:js/src/jit/Ion.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e756128` (`<unknown>`)

|      % |   Time | Callee                                                                 | Location                                                                                                     |
| -----: | -----: | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 100.0% | 16.0ms | `js::NativeObject::addDenseElementPure(JSContext*, js::NativeObject*)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e5694a4` (`<unknown>`)

|      % |   Time | Callee                                                                                                     | Location                                                                                                     |
| -----: | -----: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 100.0% | 14.3ms | `js::GetSparseElementHelper(JSContext*, JS::Handle<js::NativeObject*>, int, JS::MutableHandle<JS::Value>)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56b41c` (`<unknown>`)

|      % |   Time | Callee                                                                                                                | Location                                                                                                    |
| -----: | -----: | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% | 11.9ms | `js::NewPlainObjectBaselineFallback(JSContext*, JS::Handle<js::SharedShape*>, js::gc::AllocKind, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push_mut` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs`)

|     % |  Time | Callee                                                                                                                                                       | Location                                                                                    |
| ----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 75.8% | 6.6ms | `core::ptr::write::<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`      |
| 24.2% | 2.1ms | `<alloc::raw_vec::RawVec<webrender::gpu_types::BorderInstance>>::grow_one`                                                                                   | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/raw_vec/mod.rs` |

###### `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs`)

|      % |  Time | Callee                                                                                                                                                                | Location                                                                                |
| -----: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% | 8.6ms | `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push_mut` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs` |

###### `0x1a7f6e5d9008` (`<unknown>`)

|      % |  Time | Callee                                                   | Location                                                                                                         |
| -----: | ----: | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 100.0% | 8.0ms | `TypedArray_slice(JSContext*, unsigned int, JS::Value*)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/TypedArrayObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e72e3d0` (`<unknown>`)

|      % |  Time | Callee                                                                                                       | Location                                                                                                                                                                                    |
| -----: | ----: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 7.1ms | `mozilla::dom::Node_Binding::set_textContent(JSContext*, JS::Handle<JSObject*>, void*, JSJitSetterCallArgs)` | `s3:gecko-generated-sources:6489c39204b84717a17591991d4b06cead5e4b4b9e450f9b2aa9d4a34c4aa0fefa6e13885c98d75b8abe99dfdeefb3be6cab8cfde9f8b596aecd11b1f2ab49ab/dom/bindings/NodeBinding.cpp:` |

###### `0x1a7f6e564388` (`<unknown>`)

|      % |  Time | Callee                                                                                     | Location                                                                                                     |
| -----: | ----: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| 100.0% | 7.1ms | `js::jit::InvokeFromInterpreterStub(JSContext*, js::jit::InterpreterStubExitFrameLayout*)` | `git:github.com/mozilla-firefox/firefox:js/src/jit/VMFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `next` (`self-hosted:354:27`)

|     % |  Time | Callee           | Location    |
| ----: | ----: | ---------------- | ----------- |
| 35.9% | 1.9ms | `0x1a7f6e5c7f90` | `<unknown>` |

###### `from` (`self-hosted:475:19`)

|     % |  Time | Callee | Location              |
| ----: | ----: | ------ | --------------------- |
| 37.1% | 1.3ms | `next` | `self-hosted:2532:25` |

###### `core::ptr::drop_glue::<hashbrown::raw::RawTable<(selectors::tree::OpaqueElement, i32)>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % |  Time | Callee                                                                                             | Location                                                                                                                |
| -----: | ----: | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `<hashbrown::raw::RawTable<(selectors::tree::OpaqueElement, i32)> as core::ops::drop::Drop>::drop` | `git:github.com/mozilla-firefox/firefox:third_party/rust/hashbrown/src/raw.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `core::ptr::drop_glue::<hashbrown::map::HashMap<selectors::tree::OpaqueElement, i32, rustc_hash::FxBuildHasher>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % |  Time | Callee                                                                                    | Location                                                                               |
| -----: | ----: | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `core::ptr::drop_glue::<hashbrown::raw::RawTable<(selectors::tree::OpaqueElement, i32)>>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs` |

###### `core::ptr::drop_glue::<selectors::nth_index_cache::NthIndexCacheInner>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % |  Time | Callee                                                                                                            | Location                                                                               |
| -----: | ----: | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `core::ptr::drop_glue::<hashbrown::map::HashMap<selectors::tree::OpaqueElement, i32, rustc_hash::FxBuildHasher>>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs` |

###### `core::ptr::drop_glue::<selectors::nth_index_cache::NthIndexCache>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % |  Time | Callee                                                                   | Location                                                                               |
| -----: | ----: | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `core::ptr::drop_glue::<selectors::nth_index_cache::NthIndexCacheInner>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs` |

###### `core::ptr::drop_glue::<selectors::context::SelectorCaches>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % |  Time | Callee                                                              | Location                                                                               |
| -----: | ----: | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `core::ptr::drop_glue::<selectors::nth_index_cache::NthIndexCache>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs` |

###### `alloc::alloc::realloc_nonnull` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/alloc.rs`)

|      % |  Time | Callee    | Location                                                                                                      |
| -----: | ----: | --------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `realloc` | `git:github.com/mozilla-firefox/firefox:memory/build/malloc_decls.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `<alloc::alloc::Global>::grow_impl_runtime` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/alloc.rs`)

|      % |  Time | Callee                          | Location                                                                              |
| -----: | ----: | ------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% | 2.1ms | `alloc::alloc::realloc_nonnull` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/alloc.rs` |

### Hottest call stacks

Call stacks with the most time spent in their leaf frame.

Common call stack: `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsThread::ProcessNextEvent(bool, bool*)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThread.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `NS_ProcessNextEvent(nsIThread*, bool)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessagePump::Run(base::MessagePump::Delegate*)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessagePump.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MessageLoop::RunInternal()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MessageLoop::RunHandler()` ← `MessageLoop::Run()` ← `nsBaseAppShell::Run()` (`git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsAppShell::Run()` (`git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XRE_RunAppShell()` (`git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MessageLoop::RunInternal()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MessageLoop::RunHandler()` ← `MessageLoop::Run()` ← `XRE_InitChildProcess(int, char**, XREChildData const*)` (`git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XRE_InitChildProcess` ← `main` (`git:github.com/mozilla-firefox/firefox:browser/app/nsBrowserApp.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `fun_276d0` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `_libc_start_main` ← `_start` (`file:///opt/firefox/firefox-bin`)

|     % |    Time | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 15.3% | 309.6ms | `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 10.9% | 220.8ms | `h` (`./node_modules/d3/dist/d3.min.js:2:233933`) ← `Fc.visit` (2:105681) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  8.0% | 161.6ms | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  3.8% |  77.2ms | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  3.7% |  74.5ms | `g` (`./node_modules/d3/dist/d3.min.js:2:231215`) ← `Fc.visit` (2:105681) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  2.5% |  51.5ms | `forEach` (`self-hosted:107:22`) ← `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  1.6% |  33.2ms | `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  1.4% |  27.4ms | `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`) ← `Fc.visit` (2:105681) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.3% |  27.1ms | `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`) ← `Fc.addAll` (2:103087) ← `$c` (2:102050) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  1.3% |  26.7ms | `au` (`./node_modules/d3/dist/d3.min.js:2:79110`) ← `iu/o/<` (2:77113) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  1.3% |  26.5ms | `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`) ← `Fc.visit` (2:105681) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.3% |  26.3ms | `h` (`./node_modules/d3/dist/d3.min.js:2:233933`) ← `Fc.visit` (2:105681) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.9% |  18.9ms | `l` (`./node_modules/d3/dist/d3.min.js:2:233696`) ← `Fc.visitAfter` (2:106049) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.8% |  17.1ms | `0x1a7f6e56e008` ← `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.8% |  16.7ms | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  0.8% |  15.2ms | `0x1a7f6e56e008` ← `forEach` (`self-hosted:107:22`) ← `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.7% |  15.0ms | `JS::Value::toTag() const` (`git:github.com/mozilla-firefox/firefox:js/public/Value.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Value::isObject() const` ← `js::WrappedPtrOperations<JS::Value, JS::Handle<JS::Value>, void>::isObject() const` ← `JS::ToObject(JSContext*, JS::Handle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/public/Conversions.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `array_unshift(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Array.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `0x1a7f6e6b504c` ← `Array.prototype.unshift` ← `p` (`./node_modules/d3/dist/d3.min.js:2:77576`) ← `forEach` (`self-hosted:107:22`) ← `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) |
|  0.7% |  14.0ms | `g` (`./node_modules/d3/dist/d3.min.js:2:231215`) ← `Fc.visit` (2:105681) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.6% |  12.2ms | `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.6% |  12.0ms | `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`) ← `g` (2:1758) ← `d/<` (2:1144) ← `h` (2:223199) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

## Sampling

### Hottest functions

#### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                                     | Location                                                                                               |
| ----: | ------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| 16.0% |     148 | `iu/o/<`                                                     | `./node_modules/d3/dist/d3.min.js:2:77113`                                                             |
| 12.9% |     119 | `Fc.visit`                                                   | `./node_modules/d3/dist/d3.min.js:2:105681`                                                            |
| 12.2% |     113 | `h`                                                          | `./node_modules/d3/dist/d3.min.js:2:233933`                                                            |
|  6.0% |      56 | `poll`                                                       | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                              |
|  4.8% |      44 | `g`                                                          | `./node_modules/d3/dist/d3.min.js:2:231215`                                                            |
|  3.6% |      33 | `forEach`                                                    | `self-hosted:107:22`                                                                                   |
|  2.9% |      27 | `Cc`                                                         | `./node_modules/d3/dist/d3.min.js:2:101921`                                                            |
|  2.2% |      20 | `fun_9d100`                                                  | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                              |
|  1.7% |      16 | `kc`                                                         | `./node_modules/d3/dist/d3.min.js:2:101394`                                                            |
|  1.6% |      15 | `y/<`                                                        | `./node_modules/d3/dist/d3.min.js:2:2114`                                                              |
|  1.4% |      13 | `js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  1.4% |      13 | `Fc.visitAfter`                                              | `./node_modules/d3/dist/d3.min.js:2:106049`                                                            |
|  1.2% |      11 | `fun_9e580`                                                  | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                              |
|  1.0% |       9 | `syscall`                                                    | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                              |
|  1.0% |       9 | `au`                                                         | `./node_modules/d3/dist/d3.min.js:2:79110`                                                             |
|  1.0% |       9 | `l`                                                          | `./node_modules/d3/dist/d3.min.js:2:233696`                                                            |
|  0.8% |       7 | `0x1a7f6e56e008`                                             | `<unknown>`                                                                                            |
|  0.6% |       6 | `p`                                                          | `./node_modules/d3/dist/d3.min.js:2:77576`                                                             |
|  0.5% |       5 | `js::gc::HeaderWord::get() const`                            | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
|  0.5% |       5 | `0x1a7f6e56e3b4`                                             | `<unknown>`                                                                                            |

##### Categories

Categories accounting for at least 1.0% of self samples.

###### Third-party

|     % | Samples | Function        | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 16.0% |     148 | `iu/o/<`        | `./node_modules/d3/dist/d3.min.js:2:77113`  |
| 12.9% |     119 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 12.2% |     113 | `h`             | `./node_modules/d3/dist/d3.min.js:2:233933` |
|  4.8% |      44 | `g`             | `./node_modules/d3/dist/d3.min.js:2:231215` |
|  2.9% |      27 | `Cc`            | `./node_modules/d3/dist/d3.min.js:2:101921` |
|  1.7% |      16 | `kc`            | `./node_modules/d3/dist/d3.min.js:2:101394` |
|  1.6% |      15 | `y/<`           | `./node_modules/d3/dist/d3.min.js:2:2114`   |
|  1.4% |      13 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  1.0% |       9 | `au`            | `./node_modules/d3/dist/d3.min.js:2:79110`  |
|  1.0% |       9 | `l`             | `./node_modules/d3/dist/d3.min.js:2:233696` |
|  0.6% |       6 | `p`             | `./node_modules/d3/dist/d3.min.js:2:77576`  |
|  0.3% |       3 | `Fc.addAll`     | `./node_modules/d3/dist/d3.min.js:2:103087` |
|  0.3% |       3 | `l`             | `./node_modules/d3/dist/d3.min.js:2:232151` |
|  0.2% |       2 | `select`        | `./node_modules/d3/dist/d3.min.js:2:22328`  |
|  0.2% |       2 | `Jh`            | `./node_modules/d3/dist/d3.min.js:2:131218` |
|  0.2% |       2 | `Ic`            | `./node_modules/d3/dist/d3.min.js:2:102458` |
|  0.2% |       2 | `Oc`            | `./node_modules/d3/dist/d3.min.js:2:102489` |
|  0.1% |       1 | `_v`            | `./node_modules/d3/dist/d3.min.js:2:167702` |
|  0.1% |       1 | `hv/w/<`        | `./node_modules/d3/dist/d3.min.js:2:165814` |
|  0.1% |       1 | `zn/<`          | `./node_modules/d3/dist/d3.min.js:2:19664`  |

###### Native

|    % | Samples | Function                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Location                                                                                                                              |
| ---: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 6.0% |      56 | `poll`                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                                                             |
| 2.2% |      20 | `fun_9d100`                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                                                             |
| 1.2% |      11 | `fun_9e580`                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                                                             |
| 1.0% |       9 | `syscall`                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                                                             |
| 0.4% |       4 | `arena_t::GetNewEmptyBinRun(arena_bin_t*)`                                                                                                                                                                                                                                                                                                                                                                                                                                          | `git:github.com/mozilla-firefox/firefox:memory/build/mozjemalloc.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`                        |
| 0.3% |       3 | `nsINode::nsINode(already_AddRefed<mozilla::dom::NodeInfo>)`                                                                                                                                                                                                                                                                                                                                                                                                                        | `git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`                                  |
| 0.2% |       2 | `js::NativeObject::addProperty(JSContext*, JS::Handle<js::NativeObject*>, JS::Handle<JS::PropertyKey>, js::PropertyFlags, unsigned int*)`                                                                                                                                                                                                                                                                                                                                           | `git:github.com/mozilla-firefox/firefox:js/src/vm/Shape.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`                                 |
| 0.2% |       2 | `mozilla::PodCopy<unsigned char>(unsigned char*, unsigned char const*, unsigned long)`                                                                                                                                                                                                                                                                                                                                                                                              | `git:github.com/mozilla-firefox/firefox:mfbt/PodOperations.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`                                |
| 0.2% |       2 | `moz_arena_malloc`                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `git:github.com/mozilla-firefox/firefox:memory/build/malloc_decls.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`                         |
| 0.2% |       2 | `AttrArray::GrowTo(unsigned int)`                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `git:github.com/mozilla-firefox/firefox:dom/base/AttrArray.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`                              |
| 0.2% |       2 | `<style::gecko::wrapper::GeckoNode as style::dom::TNode>::parent_node`                                                                                                                                                                                                                                                                                                                                                                                                              | `git:github.com/mozilla-firefox/firefox:servo/components/style/gecko/wrapper.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf`             |
| 0.2% |       2 | `style::values::specified::svg_path::parse_number`                                                                                                                                                                                                                                                                                                                                                                                                                                  | `git:github.com/mozilla-firefox/firefox:servo/components/style/values/specified/svg_path.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 0.2% |       2 | `mozilla::detail::HashTable<js::MapAndIndex<js::PropMap> const, mozilla::HashSet<js::MapAndIndex<js::PropMap>, js::PropMapTable::Hasher, js::SystemAllocPolicy>::SetHashPolicy, js::SystemAllocPolicy>::lookup<(mozilla::detail::HashTable<js::MapAndIndex<js::PropMap> const, mozilla::HashSet<js::MapAndIndex<js::PropMap>, js::PropMapTable::Hasher, js::SystemAllocPolicy>::SetHashPolicy, js::SystemAllocPolicy>::LookupReason)0>(JS::PropertyKey const&, unsigned int) const` | `git:github.com/mozilla-firefox/firefox:mfbt/HashTable.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`                                    |
| 0.2% |       2 | `malloc`                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `git:github.com/mozilla-firefox/firefox:memory/build/malloc_decls.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`                         |
| 0.2% |       2 | `JS::CopyLinearStringChars(char16_t*, JSLinearString*, unsigned long, unsigned long)`                                                                                                                                                                                                                                                                                                                                                                                               | `git:github.com/mozilla-firefox/firefox:js/public/String.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`                                  |
| 0.2% |       2 | `nsAttrValue::nsAttrValue()`                                                                                                                                                                                                                                                                                                                                                                                                                                                        | `git:github.com/mozilla-firefox/firefox:dom/base/nsAttrValue.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`                            |
| 0.2% |       2 | `js::NativeObject::growSlots(JSContext*, unsigned int, unsigned int)`                                                                                                                                                                                                                                                                                                                                                                                                               | `git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`                          |
| 0.2% |       2 | `mozilla::detail::EntrySlot<mozilla::HashMapEntry<void*, mozilla::JSHolderMap::Entry*> >::matchHash(unsigned int)`                                                                                                                                                                                                                                                                                                                                                                  | `git:github.com/mozilla-firefox/firefox:mfbt/HashTable.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`                                    |
| 0.2% |       2 | `std::__uniq_ptr_impl<AttrArray::Impl, std::default_delete<AttrArray::Impl> >::reset(AttrArray::Impl*)`                                                                                                                                                                                                                                                                                                                                                                             | `file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/c++/11/bits/unique_ptr.h`                                        |
| 0.2% |       2 | `mozilla::SVGStringList::SVGStringList()`                                                                                                                                                                                                                                                                                                                                                                                                                                           | `git:github.com/mozilla-firefox/firefox:dom/svg/SVGStringList.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`                             |

###### JIT

|    % | Samples | Function         | Location    |
| ---: | ------: | ---------------- | ----------- |
| 0.8% |       7 | `0x1a7f6e56e008` | `<unknown>` |
| 0.5% |       5 | `0x1a7f6e56e3b4` | `<unknown>` |
| 0.4% |       4 | `0x1a7f6e56e368` | `<unknown>` |
| 0.2% |       2 | `0x1a7f6e6eaf10` | `<unknown>` |
| 0.2% |       2 | `0x1a7f6e56e444` | `<unknown>` |
| 0.2% |       2 | `0x1a7f6e56e41c` | `<unknown>` |
| 0.2% |       2 | `0x1a7f6e56e3a8` | `<unknown>` |
| 0.1% |       1 | `0x1a7f6e5c7f90` | `<unknown>` |
| 0.1% |       1 | `0x1a7f6e5d6734` | `<unknown>` |
| 0.1% |       1 | `0x1a7f6e5d8ea0` | `<unknown>` |
| 0.1% |       1 | `0x1a7f6e5bb45c` | `<unknown>` |
| 0.1% |       1 | `0x1a7f6e5b2230` | `<unknown>` |
| 0.1% |       1 | `0x1a7f6e5b58cc` | `<unknown>` |
| 0.1% |       1 | `0x1a7f6e56e034` | `<unknown>` |
| 0.1% |       1 | `0x1a7f6e64cf84` | `<unknown>` |
| 0.1% |       1 | `0x1a7f6e5cf800` | `<unknown>` |
| 0.1% |       1 | `0x1a7f6e56dfac` | `<unknown>` |
| 0.1% |       1 | `0x1a7f6e5bb4fc` | `<unknown>` |
| 0.1% |       1 | `0x1a7f6e5c7eb0` | `<unknown>` |
| 0.1% |       1 | `0x1a7f6e56e4e4` | `<unknown>` |

###### Standard library

|    % | Samples | Function                                                                                                                                                     | Location                                                                               |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 3.6% |      33 | `forEach`                                                                                                                                                    | `self-hosted:107:22`                                                                   |
| 0.4% |       4 | `core::ptr::write::<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs` |
| 0.2% |       2 | `next`                                                                                                                                                       | `self-hosted:354:27`                                                                   |
| 0.2% |       2 | `forEach`                                                                                                                                                    | `self-hosted:2503:20`                                                                  |
| 0.1% |       1 | `slice`                                                                                                                                                      | `self-hosted:4588:22`                                                                  |
| 0.1% |       1 | `from`                                                                                                                                                       | `self-hosted:475:19`                                                                   |
| 0.1% |       1 | `core::mem::replace::<core::option::Option<core::option::Option<u8>>>`                                                                                       | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/mem/mod.rs` |
| 0.1% |       1 | `isNaN`                                                                                                                                                      | `self-hosted:2646:22`                                                                  |

###### Garbage collector

|    % | Samples | Function                                                                                                | Location                                                                                                  |
| ---: | ------: | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 1.4% |      13 | `js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind)`                                            | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |
| 0.5% |       5 | `js::gc::HeaderWord::get() const`                                                                       | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`        |
| 0.2% |       2 | `js::GCData<unsigned int>::get() const`                                                                 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
| 0.2% |       2 | `js::GCData<js::HeapSlot*>::get() const`                                                                | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
| 0.1% |       1 | `js::gc::CellAllocator::AllocTenuredCellForNurseryAlloc<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 0.1% |       1 | `js::gc::NurseryCellHeader::NurseryCellHeader(js::gc::AllocSite*, JS::TraceKind)`                       | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`        |
| 0.1% |       1 | `js::GCData<unsigned long>::get() const`                                                                | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
| 0.1% |       1 | `js::gc::NurseryCellHeader::allocSite() const`                                                          | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`        |
| 0.1% |       1 | `js::GCBuffer<js::jit::BaselineScript*>::get() const`                                                   | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
| 0.1% |       1 | `js::gc::HeaderWord::setAtomic(unsigned long)`                                                          | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`        |
| 0.1% |       1 | `js::gc::AllocSite::incAllocCount()`                                                                    | `git:github.com/mozilla-firefox/firefox:js/src/gc/Pretenuring.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 0.1% |       1 | `js::BarrieredBase<unsigned int>::BarrieredBase(unsigned int const&)`                                   | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
| 0.1% |       1 | `js::gc::StoreBuffer::putSlot(js::NativeObject*, int, unsigned int, unsigned int)`                      | `git:github.com/mozilla-firefox/firefox:js/src/gc/StoreBuffer.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

##### Lines

Lines with the largest contribution to each function's self samples.

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |     148 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |     119 | `./node_modules/d3/dist/d3.min.js:2` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |     113 | `./node_modules/d3/dist/d3.min.js:2` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      44 | `./node_modules/d3/dist/d3.min.js:2` |

###### `forEach` (`self-hosted:107:22`)

|      % | Samples | Location          |
| -----: | ------: | ----------------- |
| 100.0% |      33 | `self-hosted:107` |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      27 | `./node_modules/d3/dist/d3.min.js:2` |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      16 | `./node_modules/d3/dist/d3.min.js:2` |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      15 | `./node_modules/d3/dist/d3.min.js:2` |

###### `js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                  |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- |
| 100.0% |      13 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:20` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |      13 | `./node_modules/d3/dist/d3.min.js:2` |

###### `au` (`./node_modules/d3/dist/d3.min.js:2:79110`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       9 | `./node_modules/d3/dist/d3.min.js:2` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:233696`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       9 | `./node_modules/d3/dist/d3.min.js:2` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       6 | `./node_modules/d3/dist/d3.min.js:2` |

###### `js::gc::HeaderWord::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                               |
| -----: | ------: | ------------------------------------------------------------------------------------------------------ |
| 100.0% |       5 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:114` |

###### `arena_t::GetNewEmptyBinRun(arena_bin_t*)` (`git:github.com/mozilla-firefox/firefox:memory/build/mozjemalloc.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Location                                                                                                            |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------- |
| 75.0% |       3 | `git:github.com/mozilla-firefox/firefox:memory/build/mozjemalloc.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:2110` |
| 25.0% |       1 | `git:github.com/mozilla-firefox/firefox:memory/build/mozjemalloc.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:2113` |

###### `core::ptr::write::<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % | Samples | Location                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------- |
| 100.0% |       4 | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs:1966` |

###### `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103087`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       3 | `./node_modules/d3/dist/d3.min.js:2` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:232151`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       3 | `./node_modules/d3/dist/d3.min.js:2` |

###### `nsINode::nsINode(already_AddRefed<mozilla::dom::NodeInfo>)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                  |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       3 | `git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:3396` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       2 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       2 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Ic` (`./node_modules/d3/dist/d3.min.js:2:102458`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       2 | `./node_modules/d3/dist/d3.min.js:2` |

###### `Oc` (`./node_modules/d3/dist/d3.min.js:2:102489`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       2 | `./node_modules/d3/dist/d3.min.js:2` |

###### `js::NativeObject::addProperty(JSContext*, JS::Handle<js::NativeObject*>, JS::Handle<JS::PropertyKey>, js::PropertyFlags, unsigned int*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Shape.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Location                                                                                                  |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- |
| 50.0% |       1 | `git:github.com/mozilla-firefox/firefox:js/src/vm/Shape.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:435` |
| 50.0% |       1 | `git:github.com/mozilla-firefox/firefox:js/src/vm/Shape.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:353` |

###### `mozilla::PodCopy<unsigned char>(unsigned char*, unsigned char const*, unsigned long)` (`git:github.com/mozilla-firefox/firefox:mfbt/PodOperations.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                   |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `git:github.com/mozilla-firefox/firefox:mfbt/PodOperations.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:112` |

###### `moz_arena_malloc` (`git:github.com/mozilla-firefox/firefox:memory/build/malloc_decls.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                          |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `git:github.com/mozilla-firefox/firefox:memory/build/malloc_decls.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:213` |

###### `AttrArray::GrowTo(unsigned int)` (`git:github.com/mozilla-firefox/firefox:dom/base/AttrArray.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                     |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `git:github.com/mozilla-firefox/firefox:dom/base/AttrArray.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:412` |

###### `<style::gecko::wrapper::GeckoNode as style::dom::TNode>::parent_node` (`git:github.com/mozilla-firefox/firefox:servo/components/style/gecko/wrapper.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                                      |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `git:github.com/mozilla-firefox/firefox:servo/components/style/gecko/wrapper.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf:478` |

###### `style::values::specified::svg_path::parse_number` (`git:github.com/mozilla-firefox/firefox:servo/components/style/values/specified/svg_path.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                                                   |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `git:github.com/mozilla-firefox/firefox:servo/components/style/values/specified/svg_path.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf:1025` |

###### `malloc` (`git:github.com/mozilla-firefox/firefox:memory/build/malloc_decls.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                         |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `git:github.com/mozilla-firefox/firefox:memory/build/malloc_decls.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:51` |

###### `JS::CopyLinearStringChars(char16_t*, JSLinearString*, unsigned long, unsigned long)` (`git:github.com/mozilla-firefox/firefox:js/public/String.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Location                                                                                                 |
| ----: | ------: | -------------------------------------------------------------------------------------------------------- |
| 50.0% |       1 | `git:github.com/mozilla-firefox/firefox:js/public/String.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:560` |
| 50.0% |       1 | `git:github.com/mozilla-firefox/firefox:js/public/String.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:561` |

###### `nsAttrValue::nsAttrValue()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsAttrValue.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                       |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `git:github.com/mozilla-firefox/firefox:dom/base/nsAttrValue.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:243` |

###### `mozilla::detail::EntrySlot<mozilla::HashMapEntry<void*, mozilla::JSHolderMap::Entry*> >::matchHash(unsigned int)` (`git:github.com/mozilla-firefox/firefox:mfbt/HashTable.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                |
| -----: | ------: | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `git:github.com/mozilla-firefox/firefox:mfbt/HashTable.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:1241` |

###### `std::__uniq_ptr_impl<AttrArray::Impl, std::default_delete<AttrArray::Impl> >::reset(AttrArray::Impl*)` (`file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/c++/11/bits/unique_ptr.h`)

|      % | Samples | Location                                                                                           |
| -----: | ------: | -------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/c++/11/bits/unique_ptr.h:180` |

###### `mozilla::SVGStringList::SVGStringList()` (`git:github.com/mozilla-firefox/firefox:dom/svg/SVGStringList.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                     |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `git:github.com/mozilla-firefox/firefox:dom/svg/SVGStringList.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:26` |

###### `next` (`self-hosted:354:27`)

|      % | Samples | Location          |
| -----: | ------: | ----------------- |
| 100.0% |       2 | `self-hosted:354` |

###### `forEach` (`self-hosted:2503:20`)

|      % | Samples | Location           |
| -----: | ------: | ------------------ |
| 100.0% |       2 | `self-hosted:2503` |

###### `js::GCData<unsigned int>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                  |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:587` |

###### `js::GCData<js::HeapSlot*>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                  |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:587` |

###### `_v` (`./node_modules/d3/dist/d3.min.js:2:167702`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `hv/w/<` (`./node_modules/d3/dist/d3.min.js:2:165814`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `zn/<` (`./node_modules/d3/dist/d3.min.js:2:19664`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `./node_modules/d3/dist/d3.min.js:2` |

###### `slice` (`self-hosted:4588:22`)

|      % | Samples | Location           |
| -----: | ------: | ------------------ |
| 100.0% |       1 | `self-hosted:4588` |

###### `from` (`self-hosted:475:19`)

|      % | Samples | Location          |
| -----: | ------: | ----------------- |
| 100.0% |       1 | `self-hosted:475` |

###### `core::mem::replace::<core::option::Option<core::option::Option<u8>>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/mem/mod.rs`)

|      % | Samples | Location                                                                                   |
| -----: | ------: | ------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/mem/mod.rs:978` |

###### `isNaN` (`self-hosted:2646:22`)

|      % | Samples | Location           |
| -----: | ------: | ------------------ |
| 100.0% |       1 | `self-hosted:2646` |

###### `js::gc::CellAllocator::AllocTenuredCellForNurseryAlloc<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                      |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf:141` |

###### `js::gc::NurseryCellHeader::NurseryCellHeader(js::gc::AllocSite*, JS::TraceKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                               |
| -----: | ------: | ------------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:605` |

###### `js::GCData<unsigned long>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                  |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:587` |

###### `js::gc::NurseryCellHeader::allocSite() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                               |
| -----: | ------: | ------------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:608` |

###### `js::GCBuffer<js::jit::BaselineScript*>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                  |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:923` |

###### `js::gc::HeaderWord::setAtomic(unsigned long)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                              |
| -----: | ------: | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:98` |

###### `js::gc::AllocSite::incAllocCount()` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Pretenuring.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                      |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Pretenuring.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:251` |

###### `js::BarrieredBase<unsigned int>::BarrieredBase(unsigned int const&)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                  |
| -----: | ------: | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:529` |

###### `js::gc::StoreBuffer::putSlot(js::NativeObject*, int, unsigned int, unsigned int)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/StoreBuffer.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Location                                                                                                      |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `git:github.com/mozilla-firefox/firefox:js/src/gc/StoreBuffer.h:6fef626dca87cf07ffdd839561f3b643655d9aaf:534` |

##### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |     148 | `o`    | `./node_modules/d3/dist/d3.min.js:2:77004` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|     % | Samples | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 60.5% |      72 | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 39.5% |      47 | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |     113 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `poll` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller                                      | Location                                                                                                    |
| -----: | ------: | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |      56 | `PollWrapper(_GPollFD*, unsigned int, int)` | `git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |      44 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `forEach` (`self-hosted:107:22`)

|     % | Samples | Caller   | Location                                   |
| ----: | ------: | -------- | ------------------------------------------ |
| 93.9% |      31 | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |
|  6.1% |       2 | `u`      | `./node_modules/d3/dist/d3.min.js:2:78514` |

###### `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`)

|     % | Samples | Caller          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 85.2% |      23 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 14.8% |       4 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `fun_9d100` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller                                                                      | Location                                                                                                        |
| ----: | ------: | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 75.0% |      15 | `memcpy`                                                                    | `file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/aarch64-linux-gnu/bits/string_fortified.h` |
| 25.0% |       5 | `js::NativeObject::growElementsNoWatchtowerCheck(JSContext*, unsigned int)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |

###### `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`)

|      % | Samples | Caller      | Location                                    |
| -----: | ------: | ----------- | ------------------------------------------- |
| 100.0% |      16 | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |

###### `y/<` (`./node_modules/d3/dist/d3.min.js:2:2114`)

|     % | Samples | Caller | Location                                  |
| ----: | ------: | ------ | ----------------------------------------- |
| 53.3% |       8 | `g`    | `./node_modules/d3/dist/d3.min.js:2:1758` |
| 46.7% |       7 | `p`    | `./node_modules/d3/dist/d3.min.js:2:1697` |

###### `js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                                                   | Location                                                                                                  |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 100.0% |      13 | `js::gc::ArenaLists::refillFreeListAndAllocate(js::gc::AllocKind, js::gc::ShouldCheckThresholds, js::gc::StallAndRetry)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|     % | Samples | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 61.5% |       8 | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |
| 38.5% |       5 | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |

###### `fun_9e580` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Location                                                                                                        |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 63.6% |       7 | `memset`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/aarch64-linux-gnu/bits/string_fortified.h` |
| 27.3% |       3 | `std::__atomic_base<unsigned long>::__atomic_base()`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/c++/11/bits/atomic_base.h`                 |
|  9.1% |       1 | `mozilla::detail::HashTable<mozilla::HashMapEntry<void*, mozilla::JSHolderMap::Entry*>, mozilla::HashMap<void*, mozilla::JSHolderMap::Entry*, mozilla::DefaultHasher<void*, void>, InfallibleAllocPolicy>::MapHashPolicy, InfallibleAllocPolicy>::createTable(InfallibleAllocPolicy&, unsigned int, mozilla::detail::HashTable<mozilla::HashMapEntry<void*, mozilla::JSHolderMap::Entry*>, mozilla::HashMap<void*, mozilla::JSHolderMap::Entry*, mozilla::DefaultHasher<void*, void>, InfallibleAllocPolicy>::MapHashPolicy, InfallibleAllocPolicy>::FailureBehavior)::{lambda(mozilla::detail::EntrySlot<mozilla::HashMapEntry<void*, mozilla::JSHolderMap::Entry*> >&)#1}::operator()(mozilla::detail::EntrySlot<mozilla::HashMapEntry<void*, mozilla::JSHolderMap::Entry*> >&) const` | `git:github.com/mozilla-firefox/firefox:mfbt/HashTable.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`              |

###### `syscall` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|     % | Samples | Caller                                                                                                       | Location                                                                                                       |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| 44.4% |       4 | `mozilla::OffTheBooksMutex::Unlock()`                                                                        | `git:github.com/mozilla-firefox/firefox:xpcom/threads/Mutex.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`        |
| 33.3% |       3 | `mozilla::OffTheBooksCondVar::Notify()`                                                                      | `git:github.com/mozilla-firefox/firefox:xpcom/threads/CondVar.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |
| 11.1% |       1 | `mozilla::FutexSyscall(std::atomic<unsigned int>*, int, unsigned int, timespec const*, void*, unsigned int)` | `git:github.com/mozilla-firefox/firefox:mozglue/misc/Futex_linux.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 11.1% |       1 | `_mmap(void*, unsigned long, int, int, int, long)`                                                           | `git:github.com/mozilla-firefox/firefox:memory/build/Chunk.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`       |

###### `au` (`./node_modules/d3/dist/d3.min.js:2:79110`)

|      % | Samples | Caller   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% |       9 | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:233696`)

|      % | Samples | Caller          | Location                                    |
| -----: | ------: | --------------- | ------------------------------------------- |
| 100.0% |       9 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `0x1a7f6e56e008` (`<unknown>`)

|     % | Samples | Caller     | Location                                    |
| ----: | ------: | ---------- | ------------------------------------------- |
| 85.7% |       6 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 14.3% |       1 | `forEach`  | `self-hosted:107:22`                        |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

|      % | Samples | Caller    | Location             |
| -----: | ------: | --------- | -------------------- |
| 100.0% |       6 | `forEach` | `self-hosted:107:22` |

###### `js::gc::HeaderWord::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Caller                                                                                    | Location                                                                                           |
| ----: | ------: | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 40.0% |       2 | `js::gc::CellWithTenuredGCPointer<js::gc::Cell, js::Shape>::headerPtr() const`            | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 20.0% |       1 | `js::gc::CellWithTenuredGCPointer<js::gc::TenuredCell, js::BaseShape>::headerPtr() const` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 20.0% |       1 | `js::gc::TenuredCellWithNonGCPointer<JSClass const>::headerPtr() const`                   | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 20.0% |       1 | `js::gc::CellWithLengthAndFlags::headerFlagsField() const`                                | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56e3b4` (`<unknown>`)

|     % | Samples | Caller          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 60.0% |       3 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 20.0% |       1 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
| 20.0% |       1 | `hv/w/<`        | `./node_modules/d3/dist/d3.min.js:2:165814` |

###### `arena_t::GetNewEmptyBinRun(arena_bin_t*)` (`git:github.com/mozilla-firefox/firefox:memory/build/mozjemalloc.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                    | Location                                                                                                       |
| -----: | ------: | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 100.0% |       4 | `arena_t::GetNonFullBinRun(arena_bin_t*)` | `git:github.com/mozilla-firefox/firefox:memory/build/mozjemalloc.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56e368` (`<unknown>`)

|     % | Samples | Caller       | Location                                    |
| ----: | ------: | ------------ | ------------------------------------------- |
| 75.0% |       3 | `Fc.visit`   | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 25.0% |       1 | `eachBefore` | `./node_modules/d3/dist/d3.min.js:2:141754` |

###### `core::ptr::write::<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % | Samples | Caller                                                                                                                                                                | Location                                                                                |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       4 | `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push_mut` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs` |

###### `Fc.addAll` (`./node_modules/d3/dist/d3.min.js:2:103087`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       3 | `$c`   | `./node_modules/d3/dist/d3.min.js:2:102050` |

###### `l` (`./node_modules/d3/dist/d3.min.js:2:232151`)

|      % | Samples | Caller                  | Location                                    |
| -----: | ------: | ----------------------- | ------------------------------------------- |
| 100.0% |       3 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |

###### `nsINode::nsINode(already_AddRefed<mozilla::dom::NodeInfo>)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                             | Location                                                                                                |
| -----: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       3 | `nsIContent::nsIContent(already_AddRefed<mozilla::dom::NodeInfo>)` | `git:github.com/mozilla-firefox/firefox:dom/base/nsIContent.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|     % | Samples | Caller                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 50.0% |       1 | `append`                         | `./node_modules/d3/dist/d3.min.js:2:26726` |
| 50.0% |       1 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:201:13`                    |

###### `Jh` (`./node_modules/d3/dist/d3.min.js:2:131218`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |       2 | `point` | `./node_modules/d3/dist/d3.min.js:2:131542` |

###### `Ic` (`./node_modules/d3/dist/d3.min.js:2:102458`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       2 | `kc`   | `./node_modules/d3/dist/d3.min.js:2:101394` |

###### `Oc` (`./node_modules/d3/dist/d3.min.js:2:102489`)

|      % | Samples | Caller      | Location                                    |
| -----: | ------: | ----------- | ------------------------------------------- |
| 100.0% |       2 | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |

###### `js::NativeObject::addProperty(JSContext*, JS::Handle<js::NativeObject*>, JS::Handle<JS::PropertyKey>, js::PropertyFlags, unsigned int*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Shape.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                                                                                                   | Location                                                                                                     |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `AddOrChangeProperty<(IsAddOrChange)0>(JSContext*, JS::Handle<js::NativeObject*>, JS::Handle<JS::PropertyKey>, JS::Handle<JS::PropertyDescriptor>, js::PropertyResult*)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::PodCopy<unsigned char>(unsigned char*, unsigned char const*, unsigned long)` (`git:github.com/mozilla-firefox/firefox:mfbt/PodOperations.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Caller                                                                                                              | Location                                                                                                     |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 50.0% |       1 | `js::NewInlineString<(js::AllowGC)1, unsigned char>(JSContext*, mozilla::Range<unsigned char const>, js::gc::Heap)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/StringType-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 50.0% |       1 | `js::CopyChars<unsigned char>(unsigned char*, JSLinearString const&)`                                               | `git:github.com/mozilla-firefox/firefox:js/src/vm/StringType.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`   |

###### `moz_arena_malloc` (`git:github.com/mozilla-firefox/firefox:memory/build/malloc_decls.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Caller                                            | Location                                                                                              |
| ----: | ------: | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 50.0% |       1 | `mozilla::dom::DOMArena::Allocate(unsigned long)` | `git:github.com/mozilla-firefox/firefox:dom/base/DOMArena.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 50.0% |       1 | `js_arena_malloc(unsigned long, unsigned long)`   | `git:github.com/mozilla-firefox/firefox:js/public/Utility.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `AttrArray::GrowTo(unsigned int)` (`git:github.com/mozilla-firefox/firefox:dom/base/AttrArray.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                            | Location                                                                                                 |
| -----: | ------: | --------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `AttrArray::GrowBy(unsigned int)` | `git:github.com/mozilla-firefox/firefox:dom/base/AttrArray.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `<style::gecko::wrapper::GeckoNode as style::dom::TNode>::parent_node` (`git:github.com/mozilla-firefox/firefox:servo/components/style/gecko/wrapper.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                        | Location                                                                                                        |
| -----: | ------: | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `<style::gecko::wrapper::GeckoNode as style::dom::TNode>::next_in_preorder_skipping_children` | `git:github.com/mozilla-firefox/firefox:servo/components/style/dom.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `style::values::specified::svg_path::parse_number` (`git:github.com/mozilla-firefox/firefox:servo/components/style/values/specified/svg_path.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                            | Location                                                                                                                              |
| -----: | ------: | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `style::values::specified::svg_path::parse_coord` | `git:github.com/mozilla-firefox/firefox:servo/components/style/values/specified/svg_path.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::detail::HashTable<js::MapAndIndex<js::PropMap> const, mozilla::HashSet<js::MapAndIndex<js::PropMap>, js::PropMapTable::Hasher, js::SystemAllocPolicy>::SetHashPolicy, js::SystemAllocPolicy>::lookup<(mozilla::detail::HashTable<js::MapAndIndex<js::PropMap> const, mozilla::HashSet<js::MapAndIndex<js::PropMap>, js::PropMapTable::Hasher, js::SystemAllocPolicy>::SetHashPolicy, js::SystemAllocPolicy>::LookupReason)0>(JS::PropertyKey const&, unsigned int) const` (`git:github.com/mozilla-firefox/firefox:mfbt/HashTable.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                                                                                                                                                                                          | Location                                                                                           |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `mozilla::detail::HashTable<js::MapAndIndex<js::PropMap> const, mozilla::HashSet<js::MapAndIndex<js::PropMap>, js::PropMapTable::Hasher, js::SystemAllocPolicy>::SetHashPolicy, js::SystemAllocPolicy>::readonlyThreadsafeLookup(JS::PropertyKey const&) const` | `git:github.com/mozilla-firefox/firefox:mfbt/HashTable.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `malloc` (`git:github.com/mozilla-firefox/firefox:memory/build/malloc_decls.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                       | Location                                                                                              |
| -----: | ------: | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `mozilla::StringBuffer::Alloc(unsigned long, mozilla::Maybe<unsigned long>)` | `git:github.com/mozilla-firefox/firefox:mfbt/StringBuffer.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `JS::CopyLinearStringChars(char16_t*, JSLinearString*, unsigned long, unsigned long)` (`git:github.com/mozilla-firefox/firefox:js/public/String.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                | Location                                                                                             |
| -----: | ------: | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `JS::CopyStringChars(JSContext*, char16_t*, JSString*, unsigned long, unsigned long)` | `git:github.com/mozilla-firefox/firefox:js/public/String.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `nsAttrValue::nsAttrValue()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsAttrValue.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                      | Location                                                                                                 |
| -----: | ------: | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `AttrArray::AddNewAttribute<nsAtom>(nsAtom*, nsAttrValue&)` | `git:github.com/mozilla-firefox/firefox:dom/base/AttrArray.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::NativeObject::growSlots(JSContext*, unsigned int, unsigned int)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                         | Location                                                                                                     |
| -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `js::NativeObject::growSlotsPure(JSContext*, js::NativeObject*, unsigned int)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::detail::EntrySlot<mozilla::HashMapEntry<void*, mozilla::JSHolderMap::Entry*> >::matchHash(unsigned int)` (`git:github.com/mozilla-firefox/firefox:mfbt/HashTable.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Location                                                                                           |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `mozilla::detail::HashTable<mozilla::HashMapEntry<void*, mozilla::JSHolderMap::Entry*>, mozilla::HashMap<void*, mozilla::JSHolderMap::Entry*, mozilla::DefaultHasher<void*, void>, InfallibleAllocPolicy>::MapHashPolicy, InfallibleAllocPolicy>::lookup<(mozilla::detail::HashTable<mozilla::HashMapEntry<void*, mozilla::JSHolderMap::Entry*>, mozilla::HashMap<void*, mozilla::JSHolderMap::Entry*, mozilla::DefaultHasher<void*, void>, InfallibleAllocPolicy>::MapHashPolicy, InfallibleAllocPolicy>::LookupReason)1>(void* const&, unsigned int) const` | `git:github.com/mozilla-firefox/firefox:mfbt/HashTable.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `std::__uniq_ptr_impl<AttrArray::Impl, std::default_delete<AttrArray::Impl> >::reset(AttrArray::Impl*)` (`file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/c++/11/bits/unique_ptr.h`)

|      % | Samples | Caller                                                                                             | Location                                                                                       |
| -----: | ------: | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `std::unique_ptr<AttrArray::Impl, std::default_delete<AttrArray::Impl> >::reset(AttrArray::Impl*)` | `file:///builds/worker/fetches/sysroot-aarch64-linux-gnu/usr/include/c++/11/bits/unique_ptr.h` |

###### `mozilla::SVGStringList::SVGStringList()` (`git:github.com/mozilla-firefox/firefox:dom/svg/SVGStringList.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                               | Location                                                                                               |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| 100.0% |       2 | `mozilla::dom::SVGTests::SVGTests()` | `git:github.com/mozilla-firefox/firefox:dom/svg/SVGTests.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e6eaf10` (`<unknown>`)

|      % | Samples | Caller     | Location                                   |
| -----: | ------: | ---------- | ------------------------------------------ |
| 100.0% |       2 | `append/<` | `./node_modules/d3/dist/d3.min.js:2:26793` |

###### `0x1a7f6e56e444` (`<unknown>`)

|     % | Samples | Caller      | Location                                    |
| ----: | ------: | ----------- | ------------------------------------------- |
| 50.0% |       1 | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |
| 50.0% |       1 | `Fc.visit`  | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `0x1a7f6e56e41c` (`<unknown>`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |       2 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `0x1a7f6e56e3a8` (`<unknown>`)

|     % | Samples | Caller          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 50.0% |       1 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
| 50.0% |       1 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `next` (`self-hosted:354:27`)

|      % | Samples | Caller | Location                                  |
| -----: | ------: | ------ | ----------------------------------------- |
| 100.0% |       2 | `J`    | `./node_modules/d3/dist/d3.min.js:2:8205` |

###### `forEach` (`self-hosted:2503:20`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       2 | `h`    | `./node_modules/d3/dist/d3.min.js:2:235656` |

###### `js::GCData<unsigned int>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                    | Location                                                                                              |
| -----: | ------: | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `js::GCData<unsigned int>::operator unsigned int() const` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::GCData<js::HeapSlot*>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Caller                                                      | Location                                                                                              |
| ----: | ------: | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 50.0% |       1 | `js::GCData<js::HeapSlot*>::operator->() const`             | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 50.0% |       1 | `js::GCData<js::HeapSlot*>::operator js::HeapSlot*() const` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `_v` (`./node_modules/d3/dist/d3.min.js:2:167702`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       1 | `Vv`   | `./node_modules/d3/dist/d3.min.js:2:170084` |

###### `hv/w/<` (`./node_modules/d3/dist/d3.min.js:2:165814`)

|      % | Samples | Caller                             | Location                |
| -----: | ------: | ---------------------------------- | ----------------------- |
| 100.0% |       1 | `globalThis.buildAndRetainDom/</<` | `./workload.mjs:205:13` |

###### `zn/<` (`./node_modules/d3/dist/d3.min.js:2:19664`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |       1 | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

###### `0x1a7f6e5c7f90` (`<unknown>`)

|      % | Samples | Caller | Location             |
| -----: | ------: | ------ | -------------------- |
| 100.0% |       1 | `next` | `self-hosted:354:27` |

###### `0x1a7f6e5d6734` (`<unknown>`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       1 | `h`    | `./node_modules/d3/dist/d3.min.js:2:233933` |

###### `0x1a7f6e5d8ea0` (`<unknown>`)

|      % | Samples | Caller      | Location                                    |
| -----: | ------: | ----------- | ------------------------------------------- |
| 100.0% |       1 | `Fc.addAll` | `./node_modules/d3/dist/d3.min.js:2:103087` |

###### `0x1a7f6e5bb45c` (`<unknown>`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       1 | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `0x1a7f6e5b2230` (`<unknown>`)

|      % | Samples | Caller   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% |       1 | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |

###### `0x1a7f6e5b58cc` (`<unknown>`)

|      % | Samples | Caller   | Location                                   |
| -----: | ------: | -------- | ------------------------------------------ |
| 100.0% |       1 | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113` |

###### `0x1a7f6e56e034` (`<unknown>`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |       1 | `point` | `./node_modules/d3/dist/d3.min.js:2:131542` |

###### `0x1a7f6e64cf84` (`<unknown>`)

|      % | Samples | Caller      | Location                                   |
| -----: | ------: | ----------- | ------------------------------------------ |
| 100.0% |       1 | `_legalize` | `./node_modules/d3/dist/d3.min.js:2:85279` |

###### `0x1a7f6e5cf800` (`<unknown>`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |       1 | `jt/<` | `./node_modules/d3/dist/d3.min.js:2:16602` |

###### `0x1a7f6e56dfac` (`<unknown>`)

|      % | Samples | Caller    | Location             |
| -----: | ------: | --------- | -------------------- |
| 100.0% |       1 | `forEach` | `self-hosted:107:22` |

###### `0x1a7f6e5bb4fc` (`<unknown>`)

|      % | Samples | Caller | Location                                  |
| -----: | ------: | ------ | ----------------------------------------- |
| 100.0% |       1 | `X`    | `./node_modules/d3/dist/d3.min.js:2:5919` |

###### `0x1a7f6e5c7eb0` (`<unknown>`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       1 | `next` | `self-hosted:2532:25` |

###### `0x1a7f6e56e4e4` (`<unknown>`)

|      % | Samples | Caller     | Location                                   |
| -----: | ------: | ---------- | ------------------------------------------ |
| 100.0% |       1 | `append/<` | `./node_modules/d3/dist/d3.min.js:2:26793` |

###### `slice` (`self-hosted:4588:22`)

|      % | Samples | Caller   | Location                                    |
| -----: | ------: | -------- | ------------------------------------------- |
| 100.0% |       1 | `hv/w/<` | `./node_modules/d3/dist/d3.min.js:2:165814` |

###### `from` (`self-hosted:475:19`)

|      % | Samples | Caller        | Location                                    |
| -----: | ------: | ------------- | ------------------------------------------- |
| 100.0% |       1 | `Ag/l.domain` | `./node_modules/d3/dist/d3.min.js:2:155179` |

###### `core::mem::replace::<core::option::Option<core::option::Option<u8>>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/mem/mod.rs`)

|      % | Samples | Caller                                                      | Location                                                                              |
| -----: | ------: | ----------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |       1 | `<core::option::Option<core::option::Option<u8>>>::replace` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/option.rs` |

###### `isNaN` (`self-hosted:2646:22`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |       1 | `Fc.cover` | `./node_modules/d3/dist/d3.min.js:2:103436` |

###### `js::gc::CellAllocator::AllocTenuredCellForNurseryAlloc<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                                                                                               | Location                                                                                                    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `js::gc::CellAllocator::AllocNurseryOrTenuredCell<(JS::TraceKind)0, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, unsigned long, js::gc::Heap, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::NurseryCellHeader::NurseryCellHeader(js::gc::AllocSite*, JS::TraceKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                           | Location                                                                                                  |
| -----: | ------: | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `js::Nursery::tryAllocateCell(js::gc::AllocSite*, unsigned long, JS::TraceKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::GCData<unsigned long>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                      | Location                                                                                              |
| -----: | ------: | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `js::GCData<unsigned long>::operator unsigned long() const` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::NurseryCellHeader::allocSite() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                    | Location                                                                                           |
| -----: | ------: | ----------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `js::gc::NurseryCellHeader::zone() const` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::GCBuffer<js::jit::BaselineScript*>::get() const` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                              | Location                                                                                              |
| -----: | ------: | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `js::GCBuffer<js::jit::BaselineScript*>::operator js::jit::BaselineScript*() const` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::HeaderWord::setAtomic(unsigned long)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                   | Location                                                                                           |
| -----: | ------: | ---------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `js::gc::HeaderWord::set(unsigned long)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::AllocSite::incAllocCount()` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Pretenuring.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                           | Location                                                                                                  |
| -----: | ------: | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `js::Nursery::tryAllocateCell(js::gc::AllocSite*, unsigned long, JS::TraceKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::BarrieredBase<unsigned int>::BarrieredBase(unsigned int const&)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                  | Location                                                                                              |
| -----: | ------: | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `js::GCData<unsigned int>::GCData(unsigned int const&)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::StoreBuffer::putSlot(js::NativeObject*, int, unsigned int, unsigned int)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/StoreBuffer.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                      | Location                                                                                              |
| -----: | ------: | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `js::HeapSlot::post(js::NativeObject*, js::HeapSlot::Kind, unsigned int, JS::Value const&)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Barrier.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

#### Total samples

Functions with the most samples collected within the function and its callees.

##### Categories

Categories accounting for at least 1.0% of self samples.

###### Third-party

|     % | Samples | Function                | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 44.9% |     416 | `h`                     | `./node_modules/d3/dist/d3.min.js:2:235656` |
| 44.6% |     413 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |
| 36.5% |     338 | `Fc.visit`              | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 29.2% |     270 | `d`                     | `./node_modules/d3/dist/d3.min.js:2:223550` |
| 27.5% |     255 | `f`                     | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 26.1% |     242 | `i`                     | `./node_modules/d3/dist/d3.min.js:2:76807`  |
| 26.0% |     241 | `o`                     | `./node_modules/d3/dist/d3.min.js:2:77004`  |
| 26.0% |     241 | `iu/i/<`                | `./node_modules/d3/dist/d3.min.js:2:76982`  |
| 25.6% |     237 | `iu/o/<`                | `./node_modules/d3/dist/d3.min.js:2:77113`  |
| 16.6% |     154 | `a`                     | `./node_modules/d3/dist/d3.min.js:2:231054` |
| 12.3% |     114 | `h`                     | `./node_modules/d3/dist/d3.min.js:2:233933` |
|  9.0% |      83 | `each`                  | `./node_modules/d3/dist/d3.min.js:2:25558`  |
|  7.7% |      71 | `attr`                  | `./node_modules/d3/dist/d3.min.js:2:25709`  |
|  5.7% |      53 | `hn/<`                  | `./node_modules/d3/dist/d3.min.js:2:18176`  |
|  4.9% |      45 | `p`                     | `./node_modules/d3/dist/d3.min.js:2:77576`  |
|  4.8% |      44 | `g`                     | `./node_modules/d3/dist/d3.min.js:2:231215` |
|  4.5% |      42 | `Fc.visitAfter`         | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  4.4% |      41 | `call`                  | `./node_modules/d3/dist/d3.min.js:2:25192`  |
|  3.7% |      34 | `select`                | `./node_modules/d3/dist/d3.min.js:2:22328`  |
|  3.3% |      31 | `append`                | `./node_modules/d3/dist/d3.min.js:2:26726`  |

###### Native

|      % | Samples | Function                                                                                                                                               | Location                                                                                                                |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `nsThread::ProcessNextEvent(bool, bool*)`                                                                                                              | `git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThread.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`            |
| 100.0% |     926 | `NS_ProcessNextEvent(nsIThread*, bool)`                                                                                                                | `git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`       |
| 100.0% |     926 | `mozilla::ipc::MessagePump::Run(base::MessagePump::Delegate*)`                                                                                         | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessagePump.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`              |
| 100.0% |     926 | `MessageLoop::RunInternal()`                                                                                                                           | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 100.0% |     926 | `MessageLoop::RunHandler()`                                                                                                                            | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 100.0% |     926 | `MessageLoop::Run()`                                                                                                                                   | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 100.0% |     926 | `nsBaseAppShell::Run()`                                                                                                                                | `git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`             |
| 100.0% |     926 | `nsAppShell::Run()`                                                                                                                                    | `git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`             |
| 100.0% |     926 | `XRE_RunAppShell()`                                                                                                                                    | `git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |
| 100.0% |     926 | `XRE_InitChildProcess(int, char**, XREChildData const*)`                                                                                               | `git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |
| 100.0% |     926 | `XRE_InitChildProcess`                                                                                                                                 | `<unknown>`                                                                                                             |
| 100.0% |     926 | `main`                                                                                                                                                 | `git:github.com/mozilla-firefox/firefox:browser/app/nsBrowserApp.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`          |
| 100.0% |     926 | `fun_276d0`                                                                                                                                            | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                                               |
| 100.0% |     926 | `_libc_start_main`                                                                                                                                     | `file:///lib/aarch64-linux-gnu/libc.so.6`                                                                               |
| 100.0% |     926 | `_start`                                                                                                                                               | `file:///opt/firefox/firefox-bin`                                                                                       |
|  94.0% |     870 | `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)`                                          | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`           |
|  94.0% |     870 | `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`           |
|  94.0% |     870 | `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)`                             | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`           |
|  94.0% |     870 | `mozilla::ipc::MessageChannel::MessageTask::Run()`                                                                                                     | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`           |
|  94.0% |     870 | `mozilla::RunnableTask::Run()`                                                                                                                         | `git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |

###### JIT

|    % | Samples | Function         | Location    |
| ---: | ------: | ---------------- | ----------- |
| 4.4% |      41 | `0x1a7f6e6a289c` | `<unknown>` |
| 2.1% |      19 | `0x1a7f6e56b49c` | `<unknown>` |
| 1.8% |      17 | `0x1a7f6e6b8830` | `<unknown>` |
| 1.7% |      16 | `0x1a7f6e5644f0` | `<unknown>` |
| 1.4% |      13 | `0x1a7f6e6c2b8c` | `<unknown>` |
| 0.9% |       8 | `0x1a7f6e564ec8` | `<unknown>` |
| 0.9% |       8 | `0x1a7f6e56739c` | `<unknown>` |
| 0.8% |       7 | `0x1a7f6e569ec4` | `<unknown>` |
| 0.8% |       7 | `0x1a7f6e56e008` | `<unknown>` |
| 0.6% |       6 | `0x1a7f6e756128` | `<unknown>` |
| 0.5% |       5 | `0x1a7f6e56b964` | `<unknown>` |
| 0.5% |       5 | `0x1a7f6e56e3b4` | `<unknown>` |
| 0.5% |       5 | `0x1a7f6e56e558` | `<unknown>` |
| 0.4% |       4 | `0x1a7f6e72e3d0` | `<unknown>` |
| 0.4% |       4 | `0x1a7f6e56e368` | `<unknown>` |
| 0.4% |       4 | `0x1a7f6e5d9008` | `<unknown>` |
| 0.3% |       3 | `0x1a7f6e5694a4` | `<unknown>` |
| 0.3% |       3 | `0x1a7f6e56b7d8` | `<unknown>` |
| 0.3% |       3 | `0x1a7f6e6b504c` | `<unknown>` |
| 0.2% |       2 | `0x1a7f6e5d6b10` | `<unknown>` |

###### Standard library

|     % | Samples | Function                                                                                                                                                              | Location                                                                                |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 93.5% |     866 | `receiveMessage`                                                                                                                                                      | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23`      |
| 93.4% |     865 | `evaluate.sandbox/promise<`                                                                                                                                           | `chrome://remote/content/marionette/evaluate.sys.mjs:103:29`                            |
| 93.4% |     865 | `evaluate.sandbox`                                                                                                                                                    | `chrome://remote/content/marionette/evaluate.sys.mjs:77:29`                             |
| 93.4% |     865 | `executeScript`                                                                                                                                                       | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`      |
| 44.8% |     415 | `forEach`                                                                                                                                                             | `self-hosted:2503:20`                                                                   |
| 26.5% |     245 | `map`                                                                                                                                                                 | `self-hosted:125:18`                                                                    |
|  8.5% |      79 | `forEach`                                                                                                                                                             | `self-hosted:107:22`                                                                    |
|  0.5% |       5 | `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push_mut` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs` |
|  0.5% |       5 | `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push`     | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs` |
|  0.4% |       4 | `core::ptr::write::<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>`          | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`  |
|  0.3% |       3 | `next`                                                                                                                                                                | `self-hosted:354:27`                                                                    |
|  0.2% |       2 | `from`                                                                                                                                                                | `self-hosted:475:19`                                                                    |
|  0.1% |       1 | `cloneObject`                                                                                                                                                         | `chrome://remote/content/marionette/json.sys.mjs:43:21`                                 |
|  0.1% |       1 | `deserializeJSON`                                                                                                                                                     | `chrome://remote/content/marionette/json.sys.mjs:244:27`                                |
|  0.1% |       1 | `json.deserialize`                                                                                                                                                    | `chrome://remote/content/marionette/json.sys.mjs:243:29`                                |
|  0.1% |       1 | `slice`                                                                                                                                                               | `self-hosted:4588:22`                                                                   |
|  0.1% |       1 | `next`                                                                                                                                                                | `self-hosted:2532:25`                                                                   |
|  0.1% |       1 | `exec`                                                                                                                                                                | `self-hosted:4036:31`                                                                   |
|  0.1% |       1 | `core::ptr::drop_glue::<hashbrown::raw::RawTable<(selectors::tree::OpaqueElement, i32)>>`                                                                             | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`  |
|  0.1% |       1 | `core::ptr::drop_glue::<hashbrown::map::HashMap<selectors::tree::OpaqueElement, i32, rustc_hash::FxBuildHasher>>`                                                     | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`  |

###### Garbage collector

|    % | Samples | Function                                                                                                                                                                                                                         | Location                                                                                                    |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 3.0% |      28 | `js::gc::CellAllocator::AllocNurseryOrTenuredCell<(JS::TraceKind)0, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, unsigned long, js::gc::Heap, js::gc::AllocSite*)`                                                             | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 2.6% |      24 | `js::gc::CellAllocator::NewObject<js::NativeObject, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, js::gc::Heap, JSClass const*, js::gc::AllocSite*)`                                                                            | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 2.6% |      24 | `js::gc::CellAllocator::NewCell<js::NativeObject, (js::AllowGC)1, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&>(JSContext*, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 2.4% |      22 | `js::gc::GCRuntime::collectNursery(JS::GCOptions, JS::GCReason, js::gcstats::PhaseKind)`                                                                                                                                         | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`          |
| 2.4% |      22 | `js::gc::GCRuntime::minorGC(JS::GCReason, js::gcstats::PhaseKind)`                                                                                                                                                               | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`          |
| 2.4% |      22 | `js::gc::CellAllocator::RetryNurseryAlloc<(js::AllowGC)1>(JSContext*, JS::TraceKind, js::gc::AllocKind, unsigned long, js::gc::AllocSite*)`                                                                                      | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`   |
| 2.3% |      21 | `js::Nursery::collect(JS::GCOptions, JS::GCReason)`                                                                                                                                                                              | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
| 1.6% |      15 | `js::gc::ArenaLists::refillFreeListAndAllocate(js::gc::AllocKind, js::gc::ShouldCheckThresholds, js::gc::StallAndRetry)`                                                                                                         | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`   |
| 1.4% |      13 | `js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind)`                                                                                                                                                                     | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |
| 1.4% |      13 | `Minor GC`                                                                                                                                                                                                                       | `<unknown>`                                                                                                 |
| 1.3% |      12 | `js::Nursery::doCollection(js::gc::AutoGCSession&, JS::GCOptions, JS::GCReason)`                                                                                                                                                 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |
| 1.0% |       9 | `js::gc::GCRuntime::refillFreeList(JS::Zone*, js::gc::AllocKind)`                                                                                                                                                                | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`   |
| 1.0% |       9 | `js::gc::CellAllocator::AllocTenuredCellUnchecked<(js::AllowGC)1>(JS::Zone*, js::gc::AllocKind)`                                                                                                                                 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`   |
| 0.9% |       8 | `js::gc::TenuringTracer::collectToObjectFixedPoint()`                                                                                                                                                                            | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |
| 0.8% |       7 | `js::gc::TenuringTracer::promoteObjectSlow(JSObject*)`                                                                                                                                                                           | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |
| 0.8% |       7 | `js::gc::TenuringTracer::promoteObject(JSObject*)`                                                                                                                                                                               | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |
| 0.8% |       7 | `js::gc::TenuringTracer::traverse(JS::Value*)`                                                                                                                                                                                   | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |
| 0.8% |       7 | `js::gc::TenuringTracer::traceSlots(JS::Value*, JS::Value*)`                                                                                                                                                                     | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |
| 0.8% |       7 | `js::gc::TenuringTracer::traceObject(JSObject*)`                                                                                                                                                                                 | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |
| 0.6% |       6 | `js::gc::TenuringTracer::traceObjectElements(JS::Value*, unsigned int)`                                                                                                                                                          | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |

##### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `nsThread::ProcessNextEvent(bool, bool*)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThread.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                  | Location                                                                                                          |
| -----: | ------: | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `NS_ProcessNextEvent(nsIThread*, bool)` | `git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `NS_ProcessNextEvent(nsIThread*, bool)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                         | Location                                                                                                   |
| -----: | ------: | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `mozilla::ipc::MessagePump::Run(base::MessagePump::Delegate*)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessagePump.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::ipc::MessagePump::Run(base::MessagePump::Delegate*)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessagePump.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                       | Location                                                                                                                |
| -----: | ------: | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `MessageLoop::RunInternal()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `MessageLoop::RunInternal()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                      | Location                                                                                                                |
| -----: | ------: | --------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `MessageLoop::RunHandler()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `MessageLoop::RunHandler()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller               | Location                                                                                                                |
| -----: | ------: | -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `MessageLoop::Run()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `MessageLoop::Run()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                   | Location                                                                                                           |
| -----: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% |     926 | `nsBaseAppShell::Run()`                                  | `git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`        |
| 100.0% |     926 | `XRE_InitChildProcess(int, char**, XREChildData const*)` | `git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `nsBaseAppShell::Run()` (`git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller              | Location                                                                                                    |
| -----: | ------: | ------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `nsAppShell::Run()` | `git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `nsAppShell::Run()` (`git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller              | Location                                                                                                           |
| -----: | ------: | ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% |     926 | `XRE_RunAppShell()` | `git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `XRE_RunAppShell()` (`git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                       | Location                                                                                                                |
| -----: | ------: | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `MessageLoop::RunInternal()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `XRE_InitChildProcess(int, char**, XREChildData const*)` (`git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |     926 | `XRE_InitChildProcess` | `<unknown>` |

###### `XRE_InitChildProcess` (`<unknown>`)

|      % | Samples | Caller | Location                                                                                                       |
| -----: | ------: | ------ | -------------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `main` | `git:github.com/mozilla-firefox/firefox:browser/app/nsBrowserApp.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `main` (`git:github.com/mozilla-firefox/firefox:browser/app/nsBrowserApp.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller      | Location                                  |
| -----: | ------: | ----------- | ----------------------------------------- |
| 100.0% |     926 | `fun_276d0` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `fun_276d0` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller             | Location                                  |
| -----: | ------: | ------------------ | ----------------------------------------- |
| 100.0% |     926 | `_libc_start_main` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `_libc_start_main` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Caller   | Location                          |
| -----: | ------: | -------- | --------------------------------- |
| 100.0% |     926 | `_start` | `file:///opt/firefox/firefox-bin` |

###### `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                                                                                 | Location                                                                                                      |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     870 | `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                                                     | Location                                                                                                      |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     870 | `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                             | Location                                                                                                      |
| -----: | ------: | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     870 | `mozilla::ipc::MessageChannel::MessageTask::Run()` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::ipc::MessageChannel::MessageTask::Run()` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                         | Location                                                                                                           |
| -----: | ------: | ------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% |     870 | `mozilla::RunnableTask::Run()` | `git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                             | Location                                                                                                           |
| -----: | ------: | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% |     870 | `mozilla::TaskController::RunTask(mozilla::Task*)` | `git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `receiveMessage` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |     866 | `js::RunScript` | `<unknown>` |

###### `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |     865 | `js::RunScript` | `<unknown>` |

###### `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`)

|      % | Samples | Caller          | Location                                                                           |
| -----: | ------: | --------------- | ---------------------------------------------------------------------------------- |
| 100.0% |     865 | `executeScript` | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22` |

###### `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`)

|      % | Samples | Caller           | Location                                                                           |
| -----: | ------: | ---------------- | ---------------------------------------------------------------------------------- |
| 100.0% |     865 | `receiveMessage` | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235656`)

|     % | Samples | Caller                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 98.1% |     408 | `chartLayouts`                             | `./workload.mjs:116:24`                                                                                     |
|  1.2% |       5 | `js::RunScript`                            | `<unknown>`                                                                                                 |
|  0.7% |       3 | `js::Interpret(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `forEach` (`self-hosted:2503:20`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |     415 | `h`    | `./node_modules/d3/dist/d3.min.js:2:235656` |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235751`)

|      % | Samples | Caller    | Location              |
| -----: | ------: | --------- | --------------------- |
| 100.0% |     413 | `forEach` | `self-hosted:2503:20` |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|     % | Samples | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 65.7% |     222 | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 34.3% |     116 | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223550`)

|     % | Samples | Caller          | Location                |
| ----: | ------: | --------------- | ----------------------- |
| 98.1% |     265 | `chartLayouts`  | `./workload.mjs:116:24` |
|  1.9% |       5 | `js::RunScript` | `<unknown>`             |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|     % | Samples | Caller                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 99.6% |     254 | `t.forceSimulation/h/<`                    | `./node_modules/d3/dist/d3.min.js:2:235751`                                                                 |
|  0.4% |       1 | `js::Interpret(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `map` (`self-hosted:125:18`)

|     % | Samples | Caller                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 95.9% |     235 | `i`                                        | `./node_modules/d3/dist/d3.min.js:2:76807`                                                                  |
|  2.9% |       7 | `js::Interpret(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  0.8% |       2 | `d`                                        | `./node_modules/d3/dist/d3.min.js:2:223550`                                                                 |
|  0.4% |       1 | `js::RunScript`                            | `<unknown>`                                                                                                 |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

|     % | Samples | Caller          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 97.9% |     237 | `d`             | `./node_modules/d3/dist/d3.min.js:2:223550` |
|  2.1% |       5 | `js::RunScript` | `<unknown>`                                 |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

|     % | Samples | Caller          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 99.6% |     240 | `iu/i/<`        | `./node_modules/d3/dist/d3.min.js:2:76982` |
|  0.4% |       1 | `js::RunScript` | `<unknown>`                                |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

|     % | Samples | Caller          | Location             |
| ----: | ------: | --------------- | -------------------- |
| 98.3% |     237 | `map`           | `self-hosted:125:18` |
|  1.7% |       4 | `js::RunScript` | `<unknown>`          |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|     % | Samples | Caller          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 99.6% |     236 | `o`             | `./node_modules/d3/dist/d3.min.js:2:77004` |
|  0.4% |       1 | `js::RunScript` | `<unknown>`                                |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231054`)

|      % | Samples | Caller                  | Location                                    |
| -----: | ------: | ----------------------- | ------------------------------------------- |
| 100.0% |     154 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |     114 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|     % | Samples | Caller                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 81.9% |      68 | `attr`                                     | `./node_modules/d3/dist/d3.min.js:2:25709`                                                                  |
| 14.5% |      12 | `text`                                     | `./node_modules/d3/dist/d3.min.js:2:26408`                                                                  |
|  2.4% |       2 | `remove`                                   | `./node_modules/d3/dist/d3.min.js:2:27077`                                                                  |
|  1.2% |       1 | `js::Interpret(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `forEach` (`self-hosted:107:22`)

|     % | Samples | Caller   | Location                                    |
| ----: | ------: | -------- | ------------------------------------------- |
| 98.7% |      78 | `iu/o/<` | `./node_modules/d3/dist/d3.min.js:2:77113`  |
|  6.3% |       5 | `u`      | `./node_modules/d3/dist/d3.min.js:2:78514`  |
|  1.3% |       1 | `g`      | `./node_modules/d3/dist/d3.min.js:2:223789` |
|  1.3% |       1 | `p`      | `./node_modules/d3/dist/d3.min.js:2:223741` |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|     % | Samples | Caller                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 63.4% |      45 | `chartLayouts`                             | `./workload.mjs:116:24`                                                                                     |
| 14.1% |      10 | `h`                                        | `./node_modules/d3/dist/d3.min.js:2:12208`                                                                  |
|  8.5% |       6 | `globalThis.buildAndRetainDom`             | `./workload.mjs:1:32`                                                                                       |
|  7.0% |       5 | `js::Interpret(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  4.2% |       3 | `chartBreakdowns`                          | `./workload.mjs:39:27`                                                                                      |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |      53 | `each` | `./node_modules/d3/dist/d3.min.js:2:25558` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

|      % | Samples | Caller    | Location             |
| -----: | ------: | --------- | -------------------- |
| 100.0% |      45 | `forEach` | `self-hosted:107:22` |

###### `g` (`./node_modules/d3/dist/d3.min.js:2:231215`)

|      % | Samples | Caller     | Location                                    |
| -----: | ------: | ---------- | ------------------------------------------- |
| 100.0% |      44 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|     % | Samples | Caller | Location                                    |
| ----: | ------: | ------ | ------------------------------------------- |
| 57.1% |      24 | `f`    | `./node_modules/d3/dist/d3.min.js:2:233501` |
| 42.9% |      18 | `a`    | `./node_modules/d3/dist/d3.min.js:2:231054` |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

|     % | Samples | Caller                         | Location              |
| ----: | ------: | ------------------------------ | --------------------- |
| 97.6% |      40 | `globalThis.buildAndRetainDom` | `./workload.mjs:1:32` |
|  2.4% |       1 | `js::RunScript`                | `<unknown>`           |

###### `0x1a7f6e6a289c` (`<unknown>`)

|     % | Samples | Caller                 | Location    |
| ----: | ------: | ---------------------- | ----------- |
| 95.1% |      39 | `Element.setAttribute` | `<unknown>` |
|  4.9% |       2 | `JSRope::flatten`      | `<unknown>` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|     % | Samples | Caller                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 88.2% |      30 | `append`                         | `./node_modules/d3/dist/d3.min.js:2:26726` |
|  8.8% |       3 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:195:13`                    |
|  2.9% |       1 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:201:13`                    |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

|     % | Samples | Caller                           | Location                                   |
| ----: | ------: | -------------------------------- | ------------------------------------------ |
| 35.5% |      11 | `join`                           | `./node_modules/d3/dist/d3.min.js:2:24162` |
| 32.3% |      10 | `globalThis.buildAndRetainDom/<` | `./workload.mjs:185:13`                    |
| 12.9% |       4 | `globalThis.buildAndRetainDom`   | `./workload.mjs:1:32`                      |
|  9.7% |       3 | `h`                              | `./node_modules/d3/dist/d3.min.js:2:12208` |
|  9.7% |       3 | `chartLayouts`                   | `./workload.mjs:116:24`                    |

###### `js::gc::CellAllocator::AllocNurseryOrTenuredCell<(JS::TraceKind)0, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, unsigned long, js::gc::Heap, js::gc::AllocSite*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Caller                                                                                                                                                | Location                                                                                                    |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 85.7% |      24 | `js::gc::CellAllocator::NewObject<js::NativeObject, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, js::gc::Heap, JSClass const*, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 14.3% |       4 | `js::gc::CellAllocator::NewObject<js::ArrayObject, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, js::gc::Heap, JSClass const*, js::gc::AllocSite*)`  | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::NewObject<js::NativeObject, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, js::gc::Heap, JSClass const*, js::gc::AllocSite*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                                                                                                                                                           | Location                                                                                                    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |      24 | `js::gc::CellAllocator::NewCell<js::NativeObject, (js::AllowGC)1, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&>(JSContext*, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::NewCell<js::NativeObject, (js::AllowGC)1, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&>(JSContext*, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                                                                                                                                   | Location                                                                                                    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |      24 | `JSContext::newCell<js::NativeObject, (js::AllowGC)1, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&>(js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/JSContext-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::GCRuntime::collectNursery(JS::GCOptions, JS::GCReason, js::gcstats::PhaseKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                             | Location                                                                                           |
| -----: | ------: | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| 100.0% |      22 | `js::gc::GCRuntime::minorGC(JS::GCReason, js::gcstats::PhaseKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::GCRuntime::minorGC(JS::GCReason, js::gcstats::PhaseKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                                                                      | Location                                                                                                  |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |      22 | `js::gc::CellAllocator::RetryNurseryAlloc<(js::AllowGC)1>(JSContext*, JS::TraceKind, js::gc::AllocKind, unsigned long, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::RetryNurseryAlloc<(js::AllowGC)1>(JSContext*, JS::TraceKind, js::gc::AllocKind, unsigned long, js::gc::AllocSite*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                                                                                               | Location                                                                                                    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |      22 | `js::gc::CellAllocator::AllocNurseryOrTenuredCell<(JS::TraceKind)0, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, unsigned long, js::gc::Heap, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::Nursery::collect(JS::GCOptions, JS::GCReason)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                   | Location                                                                                           |
| -----: | ------: | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% |      21 | `js::gc::GCRuntime::collectNursery(JS::GCOptions, JS::GCReason, js::gcstats::PhaseKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56b49c` (`<unknown>`)

|     % | Samples | Caller     | Location                                    |
| ----: | ------: | ---------- | ------------------------------------------- |
| 52.6% |      10 | `Minor GC` | `<unknown>`                                 |
| 42.1% |       8 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  5.3% |       1 | `Gd`       | `./node_modules/d3/dist/d3.min.js:2:139995` |

###### `0x1a7f6e6b8830` (`<unknown>`)

|     % | Samples | Caller                     | Location                                   |
| ----: | ------: | -------------------------- | ------------------------------------------ |
| 94.1% |      16 | `Document.createElementNS` | `<unknown>`                                |
|  5.9% |       1 | `Ot/<`                     | `./node_modules/d3/dist/d3.min.js:2:16259` |

###### `0x1a7f6e5644f0` (`<unknown>`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |      16 | `p`    | `./node_modules/d3/dist/d3.min.js:2:77576` |

###### `js::gc::ArenaLists::refillFreeListAndAllocate(js::gc::AllocKind, js::gc::ShouldCheckThresholds, js::gc::StallAndRetry)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Caller                                                                | Location                                                                                                  |
| ----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 60.0% |       9 | `js::gc::GCRuntime::refillFreeList(JS::Zone*, js::gc::AllocKind)`     | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 40.0% |       6 | `js::gc::GCRuntime::refillFreeListInGC(JS::Zone*, js::gc::AllocKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e6c2b8c` (`<unknown>`)

|     % | Samples | Caller                 | Location    |
| ----: | ------: | ---------------------- | ----------- |
| 92.3% |      12 | `Element.setAttribute` | `<unknown>` |
|  7.7% |       1 | `JSRope::flatten`      | `<unknown>` |

###### `js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                                                   | Location                                                                                                  |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 100.0% |      13 | `js::gc::ArenaLists::refillFreeListAndAllocate(js::gc::AllocKind, js::gc::ShouldCheckThresholds, js::gc::StallAndRetry)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `Minor GC` (`<unknown>`)

|     % | Samples | Caller                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 69.2% |       9 | `Fc.visit`                                 | `./node_modules/d3/dist/d3.min.js:2:105681`                                                                 |
|  7.7% |       1 | `js::RunScript`                            | `<unknown>`                                                                                                 |
|  7.7% |       1 | `p`                                        | `./node_modules/d3/dist/d3.min.js:2:77576`                                                                  |
|  7.7% |       1 | `js::Interpret(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  7.7% |       1 | `t.geoPath`                                | `./node_modules/d3/dist/d3.min.js:2:244459`                                                                 |

###### `js::Nursery::doCollection(js::gc::AutoGCSession&, JS::GCOptions, JS::GCReason)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                              | Location                                                                                                |
| -----: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |      12 | `js::Nursery::collect(JS::GCOptions, JS::GCReason)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::GCRuntime::refillFreeList(JS::Zone*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                                           | Location                                                                                                  |
| -----: | ------: | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       9 | `js::gc::CellAllocator::AllocTenuredCellUnchecked<(js::AllowGC)1>(JS::Zone*, js::gc::AllocKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::AllocTenuredCellUnchecked<(js::AllowGC)1>(JS::Zone*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Caller                                                                                                  | Location                                                                                                  |
| ----: | ------: | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 55.6% |       5 | `js::gc::CellAllocator::AllocTenuredCell<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)`                | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 44.4% |       4 | `js::gc::CellAllocator::AllocTenuredCellForNurseryAlloc<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e564ec8` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       8 | `Baseline script compilation` | `<unknown>` |

###### `0x1a7f6e56739c` (`<unknown>`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |       8 | `p`    | `./node_modules/d3/dist/d3.min.js:2:77576` |

###### `js::gc::TenuringTracer::collectToObjectFixedPoint()` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                                           | Location                                                                                                |
| -----: | ------: | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 100.0% |       8 | `js::Nursery::doCollection(js::gc::AutoGCSession&, JS::GCOptions, JS::GCReason)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e569ec4` (`<unknown>`)

|     % | Samples | Caller                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 85.7% |       6 | `Ion script compilation` | `<unknown>` |
| 14.3% |       1 | `AddMarkerToBuffer`      | `<unknown>` |

###### `0x1a7f6e56e008` (`<unknown>`)

|     % | Samples | Caller     | Location                                    |
| ----: | ------: | ---------- | ------------------------------------------- |
| 85.7% |       6 | `Fc.visit` | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 14.3% |       1 | `forEach`  | `self-hosted:107:22`                        |

###### `js::gc::TenuringTracer::promoteObjectSlow(JSObject*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                             | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       7 | `js::gc::TenuringTracer::promoteObject(JSObject*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::promoteObject(JSObject*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                         | Location                                                                                                 |
| -----: | ------: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       7 | `js::gc::TenuringTracer::traverse(JS::Value*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::traverse(JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                       | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       7 | `js::gc::TenuringTracer::traceSlots(JS::Value*, JS::Value*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::traceSlots(JS::Value*, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Caller                                                                                                                                         | Location                                                                                                 |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 85.7% |       6 | `js::gc::TenuringTracer::traceObjectElements(JS::Value*, unsigned int)`                                                                        | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 14.3% |       1 | `js::gc::TenuringTracer::traceObjectSlots(js::NativeObject*, unsigned int, unsigned int)::$_0::operator()(js::HeapSlot*, js::HeapSlot*) const` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::traceObject(JSObject*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                                | Location                                                                                                 |
| -----: | ------: | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       7 | `js::gc::TenuringTracer::collectToObjectFixedPoint()` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e756128` (`<unknown>`)

|      % | Samples | Caller          | Location                                    |
| -----: | ------: | --------------- | ------------------------------------------- |
| 100.0% |       6 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |

###### `js::gc::TenuringTracer::traceObjectElements(JS::Value*, unsigned int)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Caller                                           | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       6 | `js::gc::TenuringTracer::traceObject(JSObject*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56b964` (`<unknown>`)

|     % | Samples | Caller   | Location                                    |
| ----: | ------: | -------- | ------------------------------------------- |
| 60.0% |       3 | `Jh`     | `./node_modules/d3/dist/d3.min.js:2:131218` |
| 40.0% |       2 | `lineTo` | `./node_modules/d3/dist/d3.min.js:2:87235`  |

###### `0x1a7f6e56e3b4` (`<unknown>`)

|     % | Samples | Caller          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 60.0% |       3 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 20.0% |       1 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
| 20.0% |       1 | `hv/w/<`        | `./node_modules/d3/dist/d3.min.js:2:165814` |

###### `0x1a7f6e56e558` (`<unknown>`)

|     % | Samples | Caller                  | Location                                   |
| ----: | ------: | ----------------------- | ------------------------------------------ |
| 20.0% |       1 | `append/<`              | `./node_modules/d3/dist/d3.min.js:2:26793` |
| 20.0% |       1 | `Element.querySelector` | `<unknown>`                                |
| 20.0% |       1 | `js::RunScript`         | `<unknown>`                                |
| 20.0% |       1 | `querySelector circle`  | `<unknown>`                                |
| 20.0% |       1 | `Node.appendChild`      | `<unknown>`                                |

###### `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push_mut` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs`)

|      % | Samples | Caller                                                                                                                                                            | Location                                                                                |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       5 | `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs` |

###### `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs`)

|     % | Samples | Caller                                                             | Location                                                                                                                              |
| ----: | ------: | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| 60.0% |       3 | `<style::values::specified::svg_path::PathParser>::parse_line_abs` | `git:github.com/mozilla-firefox/firefox:servo/components/style/values/specified/svg_path.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 40.0% |       2 | `<style::values::specified::svg_path::PathParser>::parse_moveto`   | `git:github.com/mozilla-firefox/firefox:servo/components/style/values/specified/svg_path.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e72e3d0` (`<unknown>`)

|      % | Samples | Caller                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |       4 | `set Node.textContent` | `<unknown>` |

###### `0x1a7f6e56e368` (`<unknown>`)

|     % | Samples | Caller       | Location                                    |
| ----: | ------: | ------------ | ------------------------------------------- |
| 75.0% |       3 | `Fc.visit`   | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 25.0% |       1 | `eachBefore` | `./node_modules/d3/dist/d3.min.js:2:141754` |

###### `0x1a7f6e5d9008` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       4 | `[TypedArray].prototype.slice` | `<unknown>` |

###### `core::ptr::write::<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % | Samples | Caller                                                                                                                                                                | Location                                                                                |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       4 | `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push_mut` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs` |

###### `0x1a7f6e5694a4` (`<unknown>`)

|      % | Samples | Caller | Location                                   |
| -----: | ------: | ------ | ------------------------------------------ |
| 100.0% |       3 | `p`    | `./node_modules/d3/dist/d3.min.js:2:77576` |

###### `0x1a7f6e56b7d8` (`<unknown>`)

|     % | Samples | Caller | Location                                   |
| ----: | ------: | ------ | ------------------------------------------ |
| 66.7% |       2 | `qu`   | `./node_modules/d3/dist/d3.min.js:2:87884` |
| 33.3% |       1 | `Su`   | `./node_modules/d3/dist/d3.min.js:2:82034` |

###### `0x1a7f6e6b504c` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |       3 | `Array.prototype.unshift` | `<unknown>` |

###### `next` (`self-hosted:354:27`)

|     % | Samples | Caller | Location                                  |
| ----: | ------: | ------ | ----------------------------------------- |
| 66.7% |       2 | `J`    | `./node_modules/d3/dist/d3.min.js:2:8205` |
| 33.3% |       1 | `t`    | `./node_modules/d3/dist/d3.min.js:2:4909` |

###### `0x1a7f6e5d6b10` (`<unknown>`)

|     % | Samples | Caller                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 50.0% |       1 | `Element.setAttribute`    | `<unknown>` |
| 50.0% |       1 | `Object.defineProperties` | `<unknown>` |

###### `from` (`self-hosted:475:19`)

|     % | Samples | Caller        | Location                                    |
| ----: | ------: | ------------- | ------------------------------------------- |
| 50.0% |       1 | `t`           | `./node_modules/d3/dist/d3.min.js:2:4909`   |
| 50.0% |       1 | `Ag/l.domain` | `./node_modules/d3/dist/d3.min.js:2:155179` |

###### `cloneObject` (`chrome://remote/content/marionette/json.sys.mjs:43:21`)

|      % | Samples | Caller            | Location                                                 |
| -----: | ------: | ----------------- | -------------------------------------------------------- |
| 100.0% |       1 | `deserializeJSON` | `chrome://remote/content/marionette/json.sys.mjs:244:27` |

###### `deserializeJSON` (`chrome://remote/content/marionette/json.sys.mjs:244:27`)

|      % | Samples | Caller             | Location                                                 |
| -----: | ------: | ------------------ | -------------------------------------------------------- |
| 100.0% |       1 | `json.deserialize` | `chrome://remote/content/marionette/json.sys.mjs:243:29` |

###### `json.deserialize` (`chrome://remote/content/marionette/json.sys.mjs:243:29`)

|      % | Samples | Caller           | Location                                                                           |
| -----: | ------: | ---------------- | ---------------------------------------------------------------------------------- |
| 100.0% |       1 | `receiveMessage` | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23` |

###### `slice` (`self-hosted:4588:22`)

|      % | Samples | Caller   | Location                                    |
| -----: | ------: | -------- | ------------------------------------------- |
| 100.0% |       1 | `hv/w/<` | `./node_modules/d3/dist/d3.min.js:2:165814` |

###### `next` (`self-hosted:2532:25`)

|      % | Samples | Caller | Location             |
| -----: | ------: | ------ | -------------------- |
| 100.0% |       1 | `from` | `self-hosted:475:19` |

###### `exec` (`self-hosted:4036:31`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       1 | `Jc`   | `./node_modules/d3/dist/d3.min.js:2:107030` |

###### `core::ptr::drop_glue::<hashbrown::raw::RawTable<(selectors::tree::OpaqueElement, i32)>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % | Samples | Caller                                                                                                            | Location                                                                               |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |       1 | `core::ptr::drop_glue::<hashbrown::map::HashMap<selectors::tree::OpaqueElement, i32, rustc_hash::FxBuildHasher>>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs` |

###### `core::ptr::drop_glue::<hashbrown::map::HashMap<selectors::tree::OpaqueElement, i32, rustc_hash::FxBuildHasher>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % | Samples | Caller                                                                   | Location                                                                               |
| -----: | ------: | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 100.0% |       1 | `core::ptr::drop_glue::<selectors::nth_index_cache::NthIndexCacheInner>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs` |

##### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

###### `nsThread::ProcessNextEvent(bool, bool*)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThread.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Callee                                                                                                 | Location                                                                                                        |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| 93.8% |     869 | `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()`             | `git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  6.0% |      56 | `{virtual override thunk({offset(-8)}, nsBaseAppShell::OnProcessNextEvent(nsIThreadInternal*, bool))}` | `git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`       |
|  0.1% |       1 | `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_0>::Run()`             | `git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `NS_ProcessNextEvent(nsIThread*, bool)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                    | Location                                                                                                     |
| -----: | ------: | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |     926 | `nsThread::ProcessNextEvent(bool, bool*)` | `git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThread.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::ipc::MessagePump::Run(base::MessagePump::Delegate*)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessagePump.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                  | Location                                                                                                          |
| -----: | ------: | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `NS_ProcessNextEvent(nsIThread*, bool)` | `git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `MessageLoop::RunInternal()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                                         | Location                                                                                                           |
| -----: | ------: | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% |     926 | `mozilla::ipc::MessagePump::Run(base::MessagePump::Delegate*)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessagePump.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`         |
| 100.0% |     926 | `XRE_RunAppShell()`                                            | `git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `MessageLoop::RunHandler()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                       | Location                                                                                                                |
| -----: | ------: | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `MessageLoop::RunInternal()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `MessageLoop::Run()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                      | Location                                                                                                                |
| -----: | ------: | --------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `MessageLoop::RunHandler()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `nsBaseAppShell::Run()` (`git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee               | Location                                                                                                                |
| -----: | ------: | -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `MessageLoop::Run()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `nsAppShell::Run()` (`git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                  | Location                                                                                                    |
| -----: | ------: | ----------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `nsBaseAppShell::Run()` | `git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `XRE_RunAppShell()` (`git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee              | Location                                                                                                    |
| -----: | ------: | ------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `nsAppShell::Run()` | `git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `XRE_InitChildProcess(int, char**, XREChildData const*)` (`git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee               | Location                                                                                                                |
| -----: | ------: | -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `MessageLoop::Run()` | `git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `XRE_InitChildProcess` (`<unknown>`)

|      % | Samples | Callee                                                   | Location                                                                                                           |
| -----: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% |     926 | `XRE_InitChildProcess(int, char**, XREChildData const*)` | `git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `main` (`git:github.com/mozilla-firefox/firefox:browser/app/nsBrowserApp.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |     926 | `XRE_InitChildProcess` | `<unknown>` |

###### `fun_276d0` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee | Location                                                                                                       |
| -----: | ------: | ------ | -------------------------------------------------------------------------------------------------------------- |
| 100.0% |     926 | `main` | `git:github.com/mozilla-firefox/firefox:browser/app/nsBrowserApp.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `_libc_start_main` (`file:///lib/aarch64-linux-gnu/libc.so.6`)

|      % | Samples | Callee      | Location                                  |
| -----: | ------: | ----------- | ----------------------------------------- |
| 100.0% |     926 | `fun_276d0` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `_start` (`file:///opt/firefox/firefox-bin`)

|      % | Samples | Callee             | Location                                  |
| -----: | ------: | ------------------ | ----------------------------------------- |
| 100.0% |     926 | `_libc_start_main` | `file:///lib/aarch64-linux-gnu/libc.so.6` |

###### `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Callee                                                                | Location                                                                                                                                                                                  |
| ----: | ------: | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 99.9% |     869 | `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` | `s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:` |
|  0.1% |       1 | `PFOGTransport::Msg_FlushFOGData`                                     | `<unknown>`                                                                                                                                                                               |

###### `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                                                                                        | Location                                                                                                      |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     870 | `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                                                                                                                                 | Location                                                                                                      |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     870 | `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::ipc::MessageChannel::MessageTask::Run()` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                                                                                                     | Location                                                                                                      |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     870 | `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                             | Location                                                                                                      |
| -----: | ------: | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 100.0% |     870 | `mozilla::ipc::MessageChannel::MessageTask::Run()` | `git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `receiveMessage` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:203:23`)

|     % | Samples | Callee             | Location                                                                           |
| ----: | ------: | ------------------ | ---------------------------------------------------------------------------------- |
| 99.9% |     865 | `executeScript`    | `chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22` |
|  0.1% |       1 | `json.deserialize` | `chrome://remote/content/marionette/json.sys.mjs:243:29`                           |

###### `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`)

|      % | Samples | Callee                                                                                                                                       | Location                                                                                                    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |     865 | `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`)

|      % | Samples | Callee                                                                                                                                       | Location                                                                                                    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |     865 | `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`)

|      % | Samples | Callee             | Location                                                    |
| -----: | ------: | ------------------ | ----------------------------------------------------------- |
| 100.0% |     865 | `evaluate.sandbox` | `chrome://remote/content/marionette/evaluate.sys.mjs:77:29` |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:235656`)

|     % | Samples | Callee    | Location              |
| ----: | ------: | --------- | --------------------- |
| 99.8% |     415 | `forEach` | `self-hosted:2503:20` |

###### `forEach` (`self-hosted:2503:20`)

|     % | Samples | Callee                  | Location                                    |
| ----: | ------: | ----------------------- | ------------------------------------------- |
| 99.5% |     413 | `t.forceSimulation/h/<` | `./node_modules/d3/dist/d3.min.js:2:235751` |

###### `t.forceSimulation/h/<` (`./node_modules/d3/dist/d3.min.js:2:235751`)

|     % | Samples | Callee                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 61.5% |     254 | `f`                                        | `./node_modules/d3/dist/d3.min.js:2:233501`                                                                 |
| 37.3% |     154 | `a`                                        | `./node_modules/d3/dist/d3.min.js:2:231054`                                                                 |
|  0.7% |       3 | `l`                                        | `./node_modules/d3/dist/d3.min.js:2:232151`                                                                 |
|  0.2% |       1 | `js::RunScript(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  0.2% |       1 | `$c`                                       | `./node_modules/d3/dist/d3.min.js:2:102050`                                                                 |

###### `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`)

|     % | Samples | Callee           | Location                                    |
| ----: | ------: | ---------------- | ------------------------------------------- |
| 33.7% |     114 | `h`              | `./node_modules/d3/dist/d3.min.js:2:233933` |
| 13.0% |      44 | `g`              | `./node_modules/d3/dist/d3.min.js:2:231215` |
|  6.8% |      23 | `Cc`             | `./node_modules/d3/dist/d3.min.js:2:101921` |
|  2.7% |       9 | `Minor GC`       | `<unknown>`                                 |
|  2.4% |       8 | `0x1a7f6e56b49c` | `<unknown>`                                 |

###### `d` (`./node_modules/d3/dist/d3.min.js:2:223550`)

|     % | Samples | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 87.8% |     237 | `i`             | `./node_modules/d3/dist/d3.min.js:2:76807`  |
|  7.8% |      21 | `h`             | `./node_modules/d3/dist/d3.min.js:2:223199` |
|  1.9% |       5 | `js::RunScript` | `<unknown>`                                 |
|  1.1% |       3 | `J`             | `./node_modules/d3/dist/d3.min.js:2:8205`   |
|  0.7% |       2 | `map`           | `self-hosted:125:18`                        |

###### `f` (`./node_modules/d3/dist/d3.min.js:2:233501`)

|     % | Samples | Callee          | Location                                    |
| ----: | ------: | --------------- | ------------------------------------------- |
| 87.1% |     222 | `Fc.visit`      | `./node_modules/d3/dist/d3.min.js:2:105681` |
|  9.4% |      24 | `Fc.visitAfter` | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  3.1% |       8 | `$c`            | `./node_modules/d3/dist/d3.min.js:2:102050` |

###### `map` (`self-hosted:125:18`)

|     % | Samples | Callee                               | Location                                    |
| ----: | ------: | ------------------------------------ | ------------------------------------------- |
| 96.7% |     237 | `iu/i/<`                             | `./node_modules/d3/dist/d3.min.js:2:76982`  |
|  1.6% |       4 | `js::RunScript`                      | `<unknown>`                                 |
|  0.8% |       2 | `globalThis.buildAndRetainDom/rows<` | `./workload.mjs:11:29`                      |
|  0.4% |       1 | `t.contourDensity/d/<`               | `./node_modules/d3/dist/d3.min.js:2:223701` |
|  0.4% |       1 | `0x1a7f6e564308`                     | `<unknown>`                                 |

###### `i` (`./node_modules/d3/dist/d3.min.js:2:76807`)

|     % | Samples | Callee                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 97.1% |     235 | `map`                                      | `self-hosted:125:18`                                                                                        |
|  2.1% |       5 | `js::RunScript(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  0.4% |       1 | `js::RunScript`                            | `<unknown>`                                                                                                 |
|  0.4% |       1 | `Array.prototype.sort`                     | `<unknown>`                                                                                                 |

###### `o` (`./node_modules/d3/dist/d3.min.js:2:77004`)

|     % | Samples | Callee           | Location                                   |
| ----: | ------: | ---------------- | ------------------------------------------ |
| 97.9% |     236 | `iu/o/<`         | `./node_modules/d3/dist/d3.min.js:2:77113` |
|  0.8% |       2 | `0x1a7f6e56b41c` | `<unknown>`                                |
|  0.4% |       1 | `js::RunScript`  | `<unknown>`                                |
|  0.4% |       1 | `0x1a7f6e56b0bc` | `<unknown>`                                |

###### `iu/i/<` (`./node_modules/d3/dist/d3.min.js:2:76982`)

|     % | Samples | Callee          | Location                                   |
| ----: | ------: | --------------- | ------------------------------------------ |
| 99.6% |     240 | `o`             | `./node_modules/d3/dist/d3.min.js:2:77004` |
|  0.4% |       1 | `js::RunScript` | `<unknown>`                                |

###### `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|     % | Samples | Callee           | Location                                   |
| ----: | ------: | ---------------- | ------------------------------------------ |
| 32.9% |      78 | `forEach`        | `self-hosted:107:22`                       |
|  3.8% |       9 | `au`             | `./node_modules/d3/dist/d3.min.js:2:79110` |
|  0.4% |       1 | `0x1a7f6e5b2230` | `<unknown>`                                |
|  0.4% |       1 | `0x1a7f6e5b58cc` | `<unknown>`                                |

###### `a` (`./node_modules/d3/dist/d3.min.js:2:231054`)

|     % | Samples | Callee           | Location                                    |
| ----: | ------: | ---------------- | ------------------------------------------- |
| 75.3% |     116 | `Fc.visit`       | `./node_modules/d3/dist/d3.min.js:2:105681` |
| 12.3% |      19 | `$c`             | `./node_modules/d3/dist/d3.min.js:2:102050` |
| 11.7% |      18 | `Fc.visitAfter`  | `./node_modules/d3/dist/d3.min.js:2:106049` |
|  0.6% |       1 | `0x1a7f6e5bb45c` | `<unknown>`                                 |

###### `h` (`./node_modules/d3/dist/d3.min.js:2:233933`)

|    % | Samples | Callee           | Location    |
| ---: | ------: | ---------------- | ----------- |
| 0.9% |       1 | `0x1a7f6e5d6734` | `<unknown>` |

###### `each` (`./node_modules/d3/dist/d3.min.js:2:25558`)

|     % | Samples | Callee                   | Location                                   |
| ----: | ------: | ------------------------ | ------------------------------------------ |
| 63.9% |      53 | `hn/<`                   | `./node_modules/d3/dist/d3.min.js:2:18176` |
| 15.7% |      13 | `sn/<`                   | `./node_modules/d3/dist/d3.min.js:2:18042` |
| 14.5% |      12 | `zn/<`                   | `./node_modules/d3/dist/d3.min.js:2:19664` |
|  2.4% |       2 | `Ion script compilation` | `<unknown>`                                |
|  1.2% |       1 | `0x1a7f6e56bc44`         | `<unknown>`                                |

###### `forEach` (`self-hosted:107:22`)

|     % | Samples | Callee           | Location                                    |
| ----: | ------: | ---------------- | ------------------------------------------- |
| 57.0% |      45 | `p`              | `./node_modules/d3/dist/d3.min.js:2:77576`  |
|  3.8% |       3 | `iu/u/<`         | `./node_modules/d3/dist/d3.min.js:2:78541`  |
|  1.3% |       1 | `0x1a7f6e56dfac` | `<unknown>`                                 |
|  1.3% |       1 | `0x1a7f6e564308` | `<unknown>`                                 |
|  1.3% |       1 | `g`              | `./node_modules/d3/dist/d3.min.js:2:223789` |

###### `attr` (`./node_modules/d3/dist/d3.min.js:2:25709`)

|     % | Samples | Callee                        | Location                                   |
| ----: | ------: | ----------------------------- | ------------------------------------------ |
| 95.8% |      68 | `each`                        | `./node_modules/d3/dist/d3.min.js:2:25558` |
|  1.4% |       1 | `Baseline script compilation` | `<unknown>`                                |
|  1.4% |       1 | `It`                          | `./node_modules/d3/dist/d3.min.js:2:16093` |
|  1.4% |       1 | `hn`                          | `./node_modules/d3/dist/d3.min.js:2:18155` |

###### `hn/<` (`./node_modules/d3/dist/d3.min.js:2:18176`)

|     % | Samples | Callee                                        | Location                                    |
| ----: | ------: | --------------------------------------------- | ------------------------------------------- |
| 79.2% |      42 | `Element.setAttribute`                        | `<unknown>`                                 |
| 15.1% |       8 | `a`                                           | `./node_modules/d3/dist/d3.min.js:2:244493` |
|  1.9% |       1 | `globalThis.buildAndRetainDom/chartLayouts/<` | `./workload.mjs:134:23`                     |
|  1.9% |       1 | `js::RunScript`                               | `<unknown>`                                 |
|  1.9% |       1 | `f`                                           | `./node_modules/d3/dist/d3.min.js:2:218226` |

###### `p` (`./node_modules/d3/dist/d3.min.js:2:77576`)

|     % | Samples | Callee                    | Location                                   |
| ----: | ------: | ------------------------- | ------------------------------------------ |
| 35.6% |      16 | `0x1a7f6e5644f0`          | `<unknown>`                                |
| 17.8% |       8 | `0x1a7f6e56739c`          | `<unknown>`                                |
|  8.9% |       4 | `iu/o/<`                  | `./node_modules/d3/dist/d3.min.js:2:78140` |
|  6.7% |       3 | `0x1a7f6e5694a4`          | `<unknown>`                                |
|  6.7% |       3 | `Array.prototype.unshift` | `<unknown>`                                |

###### `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`)

|     % | Samples | Callee           | Location                                    |
| ----: | ------: | ---------------- | ------------------------------------------- |
| 28.6% |      12 | `l`              | `./node_modules/d3/dist/d3.min.js:2:233696` |
| 14.3% |       6 | `0x1a7f6e756128` | `<unknown>`                                 |
|  9.5% |       4 | `Cc`             | `./node_modules/d3/dist/d3.min.js:2:101921` |
|  4.8% |       2 | `u`              | `./node_modules/d3/dist/d3.min.js:2:231519` |
|  2.4% |       1 | `0x1a7f6e644fa0` | `<unknown>`                                 |

###### `call` (`./node_modules/d3/dist/d3.min.js:2:25192`)

|     % | Samples | Callee                                     | Location                                                                                                    |
| ----: | ------: | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 58.5% |      24 | `h`                                        | `./node_modules/d3/dist/d3.min.js:2:12208`                                                                  |
| 19.5% |       8 | `globalThis.buildAndRetainDom/<`           | `./workload.mjs:201:13`                                                                                     |
| 12.2% |       5 | `globalThis.buildAndRetainDom/<`           | `./workload.mjs:195:13`                                                                                     |
|  7.3% |       3 | `js::RunScript`                            | `<unknown>`                                                                                                 |
|  2.4% |       1 | `js::RunScript(JSContext*, js::RunState&)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e6a289c` (`<unknown>`)

|      % | Samples | Callee                                                                                                                                                                             | Location                                                                                                        |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 100.0% |      41 | `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` | `git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `select` (`./node_modules/d3/dist/d3.min.js:2:22328`)

|     % | Samples | Callee           | Location                                   |
| ----: | ------: | ---------------- | ------------------------------------------ |
| 82.4% |      28 | `append/<`       | `./node_modules/d3/dist/d3.min.js:2:26793` |
|  8.8% |       3 | `jt/<`           | `./node_modules/d3/dist/d3.min.js:2:16602` |
|  2.9% |       1 | `0x1a7f6e6999e0` | `<unknown>`                                |

###### `append` (`./node_modules/d3/dist/d3.min.js:2:26726`)

|     % | Samples | Callee   | Location                                   |
| ----: | ------: | -------- | ------------------------------------------ |
| 96.8% |      30 | `select` | `./node_modules/d3/dist/d3.min.js:2:22328` |
|  3.2% |       1 | `Yt`     | `./node_modules/d3/dist/d3.min.js:2:16505` |

###### `js::gc::CellAllocator::AllocNurseryOrTenuredCell<(JS::TraceKind)0, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, unsigned long, js::gc::Heap, js::gc::AllocSite*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Callee                                                                                                                                      | Location                                                                                                  |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 78.6% |      22 | `js::gc::CellAllocator::RetryNurseryAlloc<(js::AllowGC)1>(JSContext*, JS::TraceKind, js::gc::AllocKind, unsigned long, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 17.9% |       5 | `js::gc::CellAllocator::AllocTenuredCellForNurseryAlloc<(js::AllowGC)1>(JSContext*, js::gc::AllocKind)`                                     | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  3.6% |       1 | `js::Nursery::tryAllocateCell(js::gc::AllocSite*, unsigned long, JS::TraceKind)`                                                            | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::NewObject<js::NativeObject, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, js::gc::Heap, JSClass const*, js::gc::AllocSite*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                                                                                                                                               | Location                                                                                                    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |      24 | `js::gc::CellAllocator::AllocNurseryOrTenuredCell<(JS::TraceKind)0, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, unsigned long, js::gc::Heap, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::NewCell<js::NativeObject, (js::AllowGC)1, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&>(JSContext*, js::gc::AllocKind&, js::gc::Heap&, JSClass const*&, js::gc::AllocSite*&)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                                                                                                                                | Location                                                                                                    |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |      24 | `js::gc::CellAllocator::NewObject<js::NativeObject, (js::AllowGC)1>(JSContext*, js::gc::AllocKind, js::gc::Heap, JSClass const*, js::gc::AllocSite*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::GCRuntime::collectNursery(JS::GCOptions, JS::GCReason, js::gcstats::PhaseKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Callee                                                 | Location                                                                                                |
| ----: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| 95.5% |      21 | `js::Nursery::collect(JS::GCOptions, JS::GCReason)`    | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  4.5% |       1 | `js::gc::GCRuntime::startBackgroundFreeAfterMinorGC()` | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |

###### `js::gc::GCRuntime::minorGC(JS::GCReason, js::gcstats::PhaseKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                                                                   | Location                                                                                           |
| -----: | ------: | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% |      22 | `js::gc::GCRuntime::collectNursery(JS::GCOptions, JS::GCReason, js::gcstats::PhaseKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::RetryNurseryAlloc<(js::AllowGC)1>(JSContext*, JS::TraceKind, js::gc::AllocKind, unsigned long, js::gc::AllocSite*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                                             | Location                                                                                           |
| -----: | ------: | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| 100.0% |      22 | `js::gc::GCRuntime::minorGC(JS::GCReason, js::gcstats::PhaseKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::Nursery::collect(JS::GCOptions, JS::GCReason)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Callee                                                                                   | Location                                                                                                |
| ----: | ------: | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 57.1% |      12 | `js::Nursery::doCollection(js::gc::AutoGCSession&, JS::GCOptions, JS::GCReason)`         | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 38.1% |       8 | `JSRuntime::commitPendingWrapperPreservations()`                                         | `git:github.com/mozilla-firefox/firefox:js/src/vm/Runtime.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  4.8% |       1 | `js::gc::GCRuntime::callNurseryCollectionCallbacks(JS::GCNurseryProgress, JS::GCReason)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/GC.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |

###### `0x1a7f6e56b49c` (`<unknown>`)

|      % | Samples | Callee                                                                                                           | Location                                                                                                    |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |      19 | `js::NewPlainObjectOptimizedFallback(JSContext*, JS::Handle<js::SharedShape*>, js::gc::AllocKind, js::gc::Heap)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e6b8830` (`<unknown>`)

|      % | Samples | Callee                                                                                                                  | Location                                                                                                                                                                                        |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% |      17 | `mozilla::dom::Document_Binding::createElementNS(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` | `s3:gecko-generated-sources:5225ad27dfbbae3a857d459d1ce72249a056d6a5cbe9a1819da2f642c9ed3ca580bf172d7e6a812bcb9d214707ffd2facc4e5403c4fccb5d8fdf1a37948e53df/dom/bindings/DocumentBinding.cpp:` |

###### `0x1a7f6e5644f0` (`<unknown>`)

|      % | Samples | Callee                                                                                                            | Location                                                                                                     |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |      16 | `js::AddOrUpdateSparseElementHelper(JSContext*, JS::Handle<js::NativeObject*>, int, JS::Handle<JS::Value>, bool)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::ArenaLists::refillFreeListAndAllocate(js::gc::AllocKind, js::gc::ShouldCheckThresholds, js::gc::StallAndRetry)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Callee                                                                                                               | Location                                                                                                  |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 86.7% |      13 | `js::gc::Arena::init(js::gc::GCRuntime*, js::gc::AllocKind)`                                                         | `git:github.com/mozilla-firefox/firefox:js/src/gc/Heap-inl.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`    |
|  6.7% |       1 | `js::gc::GCRuntime::allocateArena(js::gc::ArenaChunk*, JS::Zone*, js::gc::AllocKind, js::gc::ShouldCheckThresholds)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
|  6.7% |       1 | `js::AutoLockGCBgAlloc::~AutoLockGCBgAlloc()`                                                                        | `git:github.com/mozilla-firefox/firefox:js/src/gc/GCLock.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |

###### `0x1a7f6e6c2b8c` (`<unknown>`)

|      % | Samples | Callee                                                                                                                                                                             | Location                                                                                                        |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 100.0% |      13 | `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` | `git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `Minor GC` (`<unknown>`)

|     % | Samples | Callee           | Location    |
| ----: | ------: | ---------------- | ----------- |
| 76.9% |      10 | `0x1a7f6e56b49c` | `<unknown>` |
|  7.7% |       1 | `0x1a7f6e56774c` | `<unknown>` |
|  7.7% |       1 | `0x1a7f6e56b1ac` | `<unknown>` |
|  7.7% |       1 | `0x1a7f6e569894` | `<unknown>` |

###### `js::Nursery::doCollection(js::gc::AutoGCSession&, JS::GCOptions, JS::GCReason)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Callee                                                                     | Location                                                                                                 |
| ----: | ------: | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 66.7% |       8 | `js::gc::TenuringTracer::collectToObjectFixedPoint()`                      | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 16.7% |       2 | `js::Nursery::traceRoots(js::gc::AutoGCSession&, js::gc::TenuringTracer&)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`  |
| 16.7% |       2 | `js::Nursery::sweep()`                                                     | `git:github.com/mozilla-firefox/firefox:js/src/gc/Nursery.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`  |

###### `js::gc::GCRuntime::refillFreeList(JS::Zone*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                                                                                                   | Location                                                                                                  |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       9 | `js::gc::ArenaLists::refillFreeListAndAllocate(js::gc::AllocKind, js::gc::ShouldCheckThresholds, js::gc::StallAndRetry)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::CellAllocator::AllocTenuredCellUnchecked<(js::AllowGC)1>(JS::Zone*, js::gc::AllocKind)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                                            | Location                                                                                                  |
| -----: | ------: | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 100.0% |       9 | `js::gc::GCRuntime::refillFreeList(JS::Zone*, js::gc::AllocKind)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Allocator.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e564ec8` (`<unknown>`)

|      % | Samples | Callee                                                                                                  | Location                                                                                                     |
| -----: | ------: | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |       8 | `js::jit::BaselineCompileFromBaselineInterpreter(JSContext*, js::jit::BaselineFrame*, unsigned char**)` | `git:github.com/mozilla-firefox/firefox:js/src/jit/BaselineJIT.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56739c` (`<unknown>`)

|      % | Samples | Callee                                                                                        | Location                                                                                                    |
| -----: | ------: | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |       8 | `js::DelElemOperation<true>(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, bool*)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::collectToObjectFixedPoint()` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Callee                                           | Location                                                                                                 |
| ----: | ------: | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 87.5% |       7 | `js::gc::TenuringTracer::traceObject(JSObject*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 12.5% |       1 | `js::gc::Cell::isTenured() const`                | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`       |

###### `0x1a7f6e569ec4` (`<unknown>`)

|      % | Samples | Callee                                                                             | Location                                                                                             |
| -----: | ------: | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 100.0% |       7 | `js::jit::IonCompileScriptForBaselineAtEntry(JSContext*, js::jit::BaselineFrame*)` | `git:github.com/mozilla-firefox/firefox:js/src/jit/Ion.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::promoteObjectSlow(JSObject*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Callee                                                                                 | Location                                                                                                 |
| ----: | ------: | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 85.7% |       6 | `js::gc::TenuringTracer::alloc<JSObject>(JS::Zone*, js::gc::AllocKind, js::gc::Cell*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 14.3% |       1 | `js::gc::Cell::nurseryZone() const`                                                    | `git:github.com/mozilla-firefox/firefox:js/src/gc/Cell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`       |

###### `js::gc::TenuringTracer::promoteObject(JSObject*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                                 | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       7 | `js::gc::TenuringTracer::promoteObjectSlow(JSObject*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::traverse(JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                             | Location                                                                                                 |
| -----: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       7 | `js::gc::TenuringTracer::promoteObject(JSObject*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::traceSlots(JS::Value*, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                         | Location                                                                                                 |
| -----: | ------: | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       7 | `js::gc::TenuringTracer::traverse(JS::Value*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::traceObject(JSObject*)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|     % | Samples | Callee                                                                                    | Location                                                                                                 |
| ----: | ------: | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 85.7% |       6 | `js::gc::TenuringTracer::traceObjectElements(JS::Value*, unsigned int)`                   | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 14.3% |       1 | `js::gc::TenuringTracer::traceObjectSlots(js::NativeObject*, unsigned int, unsigned int)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e756128` (`<unknown>`)

|      % | Samples | Callee                                                                 | Location                                                                                                     |
| -----: | ------: | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |       6 | `js::NativeObject::addDenseElementPure(JSContext*, js::NativeObject*)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `js::gc::TenuringTracer::traceObjectElements(JS::Value*, unsigned int)` (`git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`)

|      % | Samples | Callee                                                       | Location                                                                                                 |
| -----: | ------: | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 100.0% |       6 | `js::gc::TenuringTracer::traceSlots(JS::Value*, JS::Value*)` | `git:github.com/mozilla-firefox/firefox:js/src/gc/Tenuring.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56b964` (`<unknown>`)

|      % | Samples | Callee                                                   | Location                                                                                                    |
| -----: | ------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |       5 | `js::NumberToString<(js::AllowGC)1>(JSContext*, double)` | `git:github.com/mozilla-firefox/firefox:js/src/builtin/Number.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56e558` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                                                             | Location                                                                                                        |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 60.0% |       3 | `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` | `git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 40.0% |       2 | `js::fun_apply(JSContext*, unsigned int, JS::Value*)`                                                                                                                              | `git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`      |

###### `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push_mut` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs`)

|     % | Samples | Callee                                                                                                                                                       | Location                                                                                    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 80.0% |       4 | `core::ptr::write::<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`      |
| 20.0% |       1 | `<alloc::raw_vec::RawVec<webrender::gpu_types::BorderInstance>>::grow_one`                                                                                   | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/raw_vec/mod.rs` |

###### `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs`)

|      % | Samples | Callee                                                                                                                                                                | Location                                                                                |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       5 | `<alloc::vec::Vec<style::values::generics::basic_shape::GenericShapeCommand<f32, f32, style::values::generics::position::GenericPosition<f32, f32>, f32>>>::push_mut` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs` |

###### `0x1a7f6e72e3d0` (`<unknown>`)

|      % | Samples | Callee                                                                                                       | Location                                                                                                                                                                                    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       4 | `mozilla::dom::Node_Binding::set_textContent(JSContext*, JS::Handle<JSObject*>, void*, JSJitSetterCallArgs)` | `s3:gecko-generated-sources:6489c39204b84717a17591991d4b06cead5e4b4b9e450f9b2aa9d4a34c4aa0fefa6e13885c98d75b8abe99dfdeefb3be6cab8cfde9f8b596aecd11b1f2ab49ab/dom/bindings/NodeBinding.cpp:` |

###### `0x1a7f6e5d9008` (`<unknown>`)

|      % | Samples | Callee                                                   | Location                                                                                                         |
| -----: | ------: | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 100.0% |       4 | `TypedArray_slice(JSContext*, unsigned int, JS::Value*)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/TypedArrayObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e5694a4` (`<unknown>`)

|      % | Samples | Callee                                                                                                     | Location                                                                                                     |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 100.0% |       3 | `js::GetSparseElementHelper(JSContext*, JS::Handle<js::NativeObject*>, int, JS::MutableHandle<JS::Value>)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/NativeObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e56b7d8` (`<unknown>`)

|      % | Samples | Callee                                                                           | Location                                                                                                         |
| -----: | ------: | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 100.0% |       3 | `js::NewTypedArrayWithTemplateAndLength(JSContext*, JS::Handle<JSObject*>, int)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/TypedArrayObject.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `0x1a7f6e6b504c` (`<unknown>`)

|      % | Samples | Callee                                                | Location                                                                                                   |
| -----: | ------: | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 100.0% |       3 | `array_unshift(JSContext*, unsigned int, JS::Value*)` | `git:github.com/mozilla-firefox/firefox:js/src/builtin/Array.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `next` (`self-hosted:354:27`)

|     % | Samples | Callee           | Location    |
| ----: | ------: | ---------------- | ----------- |
| 33.3% |       1 | `0x1a7f6e5c7f90` | `<unknown>` |

###### `0x1a7f6e5d6b10` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                                                             | Location                                                                                                        |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 50.0% |       1 | `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` | `git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |
| 50.0% |       1 | `obj_defineProperties(JSContext*, unsigned int, JS::Value*)`                                                                                                                       | `git:github.com/mozilla-firefox/firefox:js/src/builtin/Object.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`     |

###### `from` (`self-hosted:475:19`)

|     % | Samples | Callee | Location              |
| ----: | ------: | ------ | --------------------- |
| 50.0% |       1 | `next` | `self-hosted:2532:25` |

###### `cloneObject` (`chrome://remote/content/marionette/json.sys.mjs:43:21`)

|      % | Samples | Callee                                                                                                                                       | Location                                                                                                    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` | `git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `deserializeJSON` (`chrome://remote/content/marionette/json.sys.mjs:244:27`)

|      % | Samples | Callee        | Location                                                |
| -----: | ------: | ------------- | ------------------------------------------------------- |
| 100.0% |       1 | `cloneObject` | `chrome://remote/content/marionette/json.sys.mjs:43:21` |

###### `json.deserialize` (`chrome://remote/content/marionette/json.sys.mjs:243:29`)

|      % | Samples | Callee            | Location                                                 |
| -----: | ------: | ----------------- | -------------------------------------------------------- |
| 100.0% |       1 | `deserializeJSON` | `chrome://remote/content/marionette/json.sys.mjs:244:27` |

###### `next` (`self-hosted:2532:25`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |       1 | `0x1a7f6e5c7eb0` | `<unknown>` |

###### `exec` (`self-hosted:4036:31`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |       1 | `0x1a7f6e56dc84` | `<unknown>` |

###### `core::ptr::drop_glue::<hashbrown::raw::RawTable<(selectors::tree::OpaqueElement, i32)>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % | Samples | Callee                                                                                             | Location                                                                                                                |
| -----: | ------: | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `<hashbrown::raw::RawTable<(selectors::tree::OpaqueElement, i32)> as core::ops::drop::Drop>::drop` | `git:github.com/mozilla-firefox/firefox:third_party/rust/hashbrown/src/raw.rs:6fef626dca87cf07ffdd839561f3b643655d9aaf` |

###### `core::ptr::drop_glue::<hashbrown::map::HashMap<selectors::tree::OpaqueElement, i32, rustc_hash::FxBuildHasher>>` (`file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs`)

|      % | Samples | Callee                                                                                    | Location                                                                               |
| -----: | ------: | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |       1 | `core::ptr::drop_glue::<hashbrown::raw::RawTable<(selectors::tree::OpaqueElement, i32)>>` | `file:///builds/worker/fetches/rustc/lib/rustlib/src/rust/library/core/src/ptr/mod.rs` |

### Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `nsThread::ProcessNextEvent(bool, bool*)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThread.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `NS_ProcessNextEvent(nsIThread*, bool)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessagePump::Run(base::MessagePump::Delegate*)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessagePump.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MessageLoop::RunInternal()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MessageLoop::RunHandler()` ← `MessageLoop::Run()` ← `nsBaseAppShell::Run()` (`git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsAppShell::Run()` (`git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XRE_RunAppShell()` (`git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MessageLoop::RunInternal()` (`git:github.com/mozilla-firefox/firefox:ipc/chromium/src/base/message_loop.cc:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MessageLoop::RunHandler()` ← `MessageLoop::Run()` ← `XRE_InitChildProcess(int, char**, XREChildData const*)` (`git:github.com/mozilla-firefox/firefox:toolkit/xre/nsEmbedFunctions.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XRE_InitChildProcess` ← `main` (`git:github.com/mozilla-firefox/firefox:browser/app/nsBrowserApp.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `fun_276d0` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `_libc_start_main` ← `_start` (`file:///opt/firefox/firefox-bin`)

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 13.0% |     120 | `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                                                                       |
| 10.9% |     101 | `h` (`./node_modules/d3/dist/d3.min.js:2:233933`) ← `Fc.visit` (2:105681) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                                             |
|  6.8% |      63 | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                                                              |
|  6.0% |      56 | `poll` (`file:///lib/aarch64-linux-gnu/libc.so.6`) ← `PollWrapper(_GPollFD*, unsigned int, int)` (`git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PollWrapper` ← `fun_56d40` (`file:///lib/aarch64-linux-gnu/libglib-2.0.so.0`) ← `g_main_context_iteration` ← `nsAppShell::ProcessNextNativeEvent(bool)` (`git:github.com/mozilla-firefox/firefox:widget/gtk/nsAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsBaseAppShell::DoProcessNextNativeEvent(bool)` (`git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsBaseAppShell::OnProcessNextEvent(nsIThreadInternal*, bool)` ← `{virtual override thunk({offset(-8)}, nsBaseAppShell::OnProcessNextEvent(nsIThreadInternal*, bool))}` (`git:github.com/mozilla-firefox/firefox:widget/nsBaseAppShell.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  4.2% |      39 | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                                                              |
|  3.6% |      33 | `g` (`./node_modules/d3/dist/d3.min.js:2:231215`) ← `Fc.visit` (2:105681) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                                             |
|  3.0% |      28 | `forEach` (`self-hosted:107:22`) ← `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                                    |
|  2.6% |      24 | `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                                    |
|  1.4% |      13 | `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`) ← `Fc.visit` (2:105681) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                                            |
|  1.3% |      12 | `kc` (`./node_modules/d3/dist/d3.min.js:2:101394`) ← `Fc.addAll` (2:103087) ← `$c` (2:102050) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                         |
|  1.2% |      11 | `h` (`./node_modules/d3/dist/d3.min.js:2:233933`) ← `Fc.visit` (2:105681) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                          |
|  1.0% |       9 | `g` (`./node_modules/d3/dist/d3.min.js:2:231215`) ← `Fc.visit` (2:105681) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                          |
|  1.0% |       9 | `l` (`./node_modules/d3/dist/d3.min.js:2:233696`) ← `Fc.visitAfter` (2:106049) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                                        |
|  1.0% |       9 | `Cc` (`./node_modules/d3/dist/d3.min.js:2:101921`) ← `Fc.visit` (2:105681) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                                            |
|  0.9% |       8 | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                           |
|  0.8% |       7 | `au` (`./node_modules/d3/dist/d3.min.js:2:79110`) ← `iu/o/<` (2:77113) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                                                      |
|  0.6% |       6 | `Fc.visit` (`./node_modules/d3/dist/d3.min.js:2:105681`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `js::RunScript` ← `globalThis.buildAndRetainDom` (`./workload.mjs:1:32`) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                           |
|  0.6% |       6 | `p` (`./node_modules/d3/dist/d3.min.js:2:77576`) ← `forEach` (`self-hosted:107:22`) ← `iu/o/<` (`./node_modules/d3/dist/d3.min.js:2:77113`) ← `o` (2:77004) ← `iu/i/<` (2:76982) ← `map` (`self-hosted:125:18`) ← `i` (`./node_modules/d3/dist/d3.min.js:2:76807`) ← `d` (2:223550) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) |
|  0.6% |       6 | `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`) ← `a` (2:231054) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                                                         |
|  0.5% |       5 | `Fc.visitAfter` (`./node_modules/d3/dist/d3.min.js:2:106049`) ← `f` (2:233501) ← `t.forceSimulation/h/<` (2:235751) ← `forEach` (`self-hosted:2503:20`) ← `h` (`./node_modules/d3/dist/d3.min.js:2:235656`) ← `chartLayouts` (`./workload.mjs:116:24`) ← `globalThis.buildAndRetainDom` (1:32) ← `js::Interpret(JSContext*, js::RunState&)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/ line 4 > injectedScript[8]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `JS_ExecuteScript(JSContext*, JS::Handle<JSScript*>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ExecuteCompiledScript(JSContext*, JS::Handle<JSScript*>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/script/ScriptLoader.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::ScriptLoader::EvaluateScript(nsIGlobalObject*, JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::EvaluateScriptElement(JS::loader::ScriptLoadRequest*)` ← `mozilla::dom::ScriptLoader::ProcessRequest(JS::loader::ScriptLoadRequest*)` ← `JSExecutionContext` ← `EvaluateScript` ← `nsContentUtils::RemoveScriptBlocker()` (`git:github.com/mozilla-firefox/firefox:dom/base/nsContentUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Document::EndUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/Document.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozAutoDocUpdate::~mozAutoDocUpdate()` (`git:github.com/mozilla-firefox/firefox:dom/base/mozAutoDocUpdate.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::ReplaceOrInsertBefore(bool, nsINode*, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::InsertBeforeInternal(nsINode&, nsINode*, MutationEffectOnScript, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `nsINode::AppendChildInternal(nsINode&, MutationEffectOnScript, mozilla::ErrorResult&)` ← `nsINode::AppendChild(nsINode&, mozilla::ErrorResult&)` ← `nsINode::Append(mozilla::dom::Sequence<mozilla::dom::OwningNodeOrString> const&, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/base/nsINode.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::Element_Binding::append(JSContext*, JS::Handle<JSObject*>, void*, JSJitMethodCallArgs const&)` (`s3:gecko-generated-sources:a51440a07ccb5b5d1ca4a283018a62376e61592409dd9c1398fba5b0919aac58e9abd62262f1a431a978baff909072e7174f9e76b2822037d1ec15271eeda3cf/dom/bindings/ElementBinding.cpp:`) ← `Element.append` ← `mozilla::dom::binding_detail::GenericMethod<mozilla::dom::binding_detail::NormalThisPolicy, mozilla::dom::binding_detail::ThrowExceptions>(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:dom/bindings/BindingUtils.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `js::ForwardingProxyHandler::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Wrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::CrossCompartmentWrapper::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&) const` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/CrossCompartmentWrapper.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Proxy::call(JSContext*, JS::Handle<JSObject*>, JS::CallArgs const&)` (`git:github.com/mozilla-firefox/firefox:js/src/proxy/Proxy.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `(root scope) http://127.0.0.1:52789/` (`./:1:10`) ← `js::RunScript` ← `js::fun_apply(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/JSFunction.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `http://127.0.0.1:52789/[7]` ← `js::RunScript` ← `js::ExecuteKernel(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, js::AbstractFramePtr, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::Execute(JSContext*, JS::Handle<JSScript*>, JS::Handle<JSObject*>, JS::MutableHandle<JS::Value>)` ← `EvaluateSourceBuffer<char16_t>(JSContext*, js::ScopeKind, JS::Handle<JSObject*>, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CompilationAndEvaluation.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JS::Evaluate(JSContext*, JS::ReadOnlyCompileOptions const&, JS::SourceText<char16_t>&, JS::MutableHandle<JS::Value>)` ← `xpc::EvalInSandbox(JSContext*, JS::Handle<JSObject*>, nsTSubstring<char16_t> const&, nsTSubstring<char> const&, int, bool, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/Sandbox.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `XPConnect sandbox evaluation` ← `nsXPCComponents_Utils::EvalInSandbox(nsTSubstring<char16_t> const&, JS::Handle<JS::Value>, JS::Handle<JS::Value>, nsTSubstring<char> const&, int, bool, JSContext*, unsigned char, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCComponents.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `_NS_InvokeByIndex` (`file:///opt/firefox/libxul.so`) ← `NS_InvokeByIndex` (`git:github.com/mozilla-firefox/firefox:xpcom/reflect/xptcall/md/unix/xptcinvoke_aarch64.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Invoke()` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNative.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallMethodHelper::Call()` ← `XPCWrappedNative::CallMethod(XPCCallContext&, XPCWrappedNative::CallMode)` ← `nsIXPCComponents_Utils.evalInSandbox` ← `XPC_WN_CallMethod(JSContext*, unsigned int, JS::Value*)` (`git:github.com/mozilla-firefox/firefox:js/xpconnect/src/XPCWrappedNativeJSOps.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::CallFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox/promise<` (`chrome://remote/content/marionette/evaluate.sys.mjs:103:29`) ← `js::RunScript` ← `js::PromiseObject::create(JSContext*, JS::Handle<JSObject*>, JS::Handle<JSObject*>, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/builtin/Promise.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `PromiseConstructor(JSContext*, unsigned int, JS::Value*)` ← `CallJSNative(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), js::CallReason, JS::CallArgs const&, bool)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/Interpreter.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `CallJSNativeConstructor(JSContext*, bool (*)(JSContext*, unsigned int, JS::Value*), JS::CallArgs const&, bool)` ← `InternalConstruct(JSContext*, js::AnyConstructArgs const&, js::CallReason)` ← `js::ConstructFromStack(JSContext*, JS::CallArgs const&, js::CallReason)` ← `js::Interpret(JSContext*, js::RunState&)` ← `MaybeEnterInterpreterTrampoline(JSContext*, js::RunState&)` ← `js::RunScript(JSContext*, js::RunState&)` ← `js::InternalCallOrConstruct(JSContext*, JS::CallArgs const&, js::MaybeConstruct, js::CallReason)` ← `InternalCall(JSContext*, js::AnyInvokeArgs const&, js::CallReason)` ← `js::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, js::AnyInvokeArgs const&, JS::MutableHandle<JS::Value>, js::CallReason)` ← `evaluate.sandbox` (`chrome://remote/content/marionette/evaluate.sys.mjs:77:29`) ← `executeScript` (`chrome://remote/content/marionette/actors/MarionetteCommandsChild.sys.mjs:383:22`) ← `receiveMessage` (203:23) ← `js::RunScript` ← `JS::Call(JSContext*, JS::Handle<JS::Value>, JS::Handle<JS::Value>, JS::HandleValueArray const&, JS::MutableHandle<JS::Value>)` (`git:github.com/mozilla-firefox/firefox:js/src/vm/CallAndConstruct.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::BindingCallContext&, JS::Handle<JS::Value>, mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`s3:gecko-generated-sources:72c7a61b5c04f1b26e45571adca827298ed8abb9f09e9768239ac6bef95192c402f71c24552148bc0b2361cf91c0d00007ff36e8ba5224da023033bb8e4a332f/dom/bindings/MessageManagerBinding.cpp:`) ← `mozilla::dom::MessageListener::ReceiveMessage(mozilla::dom::ReceiveMessageArgument const&, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&, char const*, mozilla::dom::CallbackObjectBase::ExceptionHandling, JS::Realm*)` (`s3:gecko-generated-sources:8fcad0188898a5442a84c979f137fd719a2854994858737960189bc3df752a1c74a6fd4960752216a9e9240212bec9b099468dd436e9622e5d3d023782e6ec4a/dist/include/mozilla/dom/MessageManagerBinding.h:`) ← `mozilla::dom::JSActor::CallReceiveMessage(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, JS::MutableHandle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor receive message` ← `mozilla::dom::JSActor::ReceiveQuery(JSContext*, mozilla::dom::JSActorMessageMeta const&, JS::Handle<JS::Value>, mozilla::ErrorResult&)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActor.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::JSActorManager::ReceiveRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/jsactor/JSActorManager.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `JSActor message handler` ← `mozilla::dom::WindowGlobalChild::RecvRawMessage(mozilla::dom::JSActorMessageMeta const&, mozilla::dom::JSIPCValue&&, mozilla::dom::ipc::StructuredCloneData*)` (`git:github.com/mozilla-firefox/firefox:dom/ipc/WindowGlobalChild.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::dom::PWindowGlobalChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:2323acfa430958c67f7058b671fe5481b84916f309aaa2f307a042df965e90fe86cefcaf58716ae6bdd609e987afa054fb930b11a163ab470d695ce07a17553b/ipc/ipdl/PWindowGlobalChild.cpp:`) ← `PWindowGlobal::Msg_RawMessage` ← `mozilla::dom::PContentChild::OnMessageReceived(IPC::Message const&)` (`s3:gecko-generated-sources:0aaf22c4936cddf36938de127d30bdfb5c403d947c7b1bda9a3513045d762f00e268e9ad514987b991279589c8d2f35f40a424844456d6ff865e3ce0bc8b9302/ipc/ipdl/PContentChild.cpp:`) ← `mozilla::ipc::MessageChannel::DispatchAsyncMessage(mozilla::ipc::ActorLifecycleProxy*, IPC::Message const&)` (`git:github.com/mozilla-firefox/firefox:ipc/glue/MessageChannel.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::ipc::MessageChannel::DispatchMessage(mozilla::ipc::ActorLifecycleProxy*, std::unique_ptr<IPC::Message, std::default_delete<IPC::Message> >)` ← `mozilla::ipc::MessageChannel::RunMessage(mozilla::ipc::ActorLifecycleProxy*, mozilla::ipc::MessageChannel::MessageTask&)` ← `mozilla::ipc::MessageChannel::MessageTask::Run()` ← `mozilla::RunnableTask::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::RunTask(mozilla::Task*)` ← `mozilla::TaskController::DoExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` ← `Task PWindowGlobal::Msg_RawMessage` ← `mozilla::TaskController::ExecuteNextTaskOnlyMainThreadInternal(mozilla::detail::BaseAutoLock<mozilla::Mutex&> const&)` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/TaskController.cpp:6fef626dca87cf07ffdd839561f3b643655d9aaf`) ← `mozilla::TaskController::ProcessPendingMTTask(bool)` ← `mozilla::TaskController::TaskController()::$_1::operator()() const` ← `mozilla::detail::RunnableFunction<mozilla::TaskController::TaskController()::$_1>::Run()` (`git:github.com/mozilla-firefox/firefox:xpcom/threads/nsThreadUtils.h:6fef626dca87cf07ffdd839561f3b643655d9aaf`)                                                                         |
