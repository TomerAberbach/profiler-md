import { describe, expect, test } from 'vitest'
import { collapsedFormatSpec } from '../../formats/collapsed/index.ts'
import { makeCollapsed } from '../../formats/collapsed/testing.ts'
import { diffProfiles } from '../../formats/index.ts'
import { convertBytesToMd } from '../../formats/testing.ts'
import { selfSamplesTables } from '../../modalities/call-stack-profile/testing.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import { determineOrigin, logicalEntry } from '../testing.ts'
import { asyncProfilerOriginSpec } from './async-profiler.ts'

describe(`detection`, () => {
  // Detection matches raw slash-form names against the same package roots
  // categorization matches dot-form classes against, including `com/sun`.
  test.each([
    `java/util/HashMap.put`,
    `com/sun/crypto/provider/AESCrypt.encrypt`,
  ])(`detects async-profiler by the %s collapsed class frame`, name => {
    expect(
      determineOrigin({
        format: `collapsed`,
        entries: [logicalEntry(name)],
      }),
    ).toBe(`async-profiler`)
  })

  test.each([`vtable stub`, `I2C/C2I adapters(0xba)`])(
    `detects async-profiler by the %s HotSpot stub frame`,
    name => {
      expect(
        determineOrigin({
          format: `jfr`,
          entries: [logicalEntry(name)],
        }),
      ).toBe(`async-profiler`)
    },
  )

  test(`detects async-profiler by a native-library frame in a JFR stack`, () => {
    expect(
      determineOrigin({
        format: `jfr`,
        entries: [
          logicalEntry(`put(Object, Object)`, `java.util.HashMap`),
          logicalEntry(`__psynch_cvwait`, `libsystem_kernel.dylib`),
        ],
      }),
    ).toBe(`async-profiler`)
  })

  test(`a Java frame with a signature is not a native-library marker`, () => {
    expect(
      determineOrigin({
        format: `jfr`,
        entries: [logicalEntry(`load()`, `com.acme.so.Helper.dylib`)],
      }),
    ).toBe(`jdk`)
  })
})

describe(`return types`, () => {
  const bridge = `java/util/Task.run()Ljava/lang/Object|`
  const target = `java/util/Task.run()Ljava/util/Map|`
  const other = `java/util/Other.run()V`

  test(`a method's return type is shown only beside a method differing by it alone`, () => {
    const md = convertBytesToMd(
      collapsedFormatSpec,
      makeCollapsed([`${bridge};${target} 3`, `${bridge} 2`, `${other} 1`]),
      normalizeProfileToMdOptions(),
    )

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          '%': `50.0%`,
          Samples: `3`,
          Function: `run(): Map`,
          Location: `java.util.Task`,
        },
        {
          '%': `33.3%`,
          Samples: `2`,
          Function: `run(): Object`,
          Location: `java.util.Task`,
        },
        {
          '%': `16.7%`,
          Samples: `1`,
          Function: `run()`,
          Location: `java.util.Other`,
        },
      ],
    ])
  })

  test(`a diff pairs a method whose return type only one side shows`, () => {
    const md = diffProfiles(
      { data: makeCollapsed([`${target} 3`]), format: `collapsed` },
      {
        data: makeCollapsed([`${bridge};${target} 5`, `${bridge} 1`]),
        format: `collapsed`,
      },
    )

    expect(selfSamplesTables(md)).toStrictEqual([
      [
        {
          Change: `+100.0%`,
          Delta: `+3`,
          '%': `100.0%`,
          Samples: `3 → 6`,
          Function: `run()`,
          Location: `java.util.Task`,
        },
      ],
    ])
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = asyncProfilerOriginSpec

  test(`turns the slashed class into a dotted location`, () => {
    expect(
      normalizeStackFrame({ name: `java/util/HashMap.put` }),
    ).toStrictEqual({
      name: `put`,
      definition: { type: `logical`, name: `java.util.HashMap` },
    })
  })

  test(`handles a nested class and an <init> method`, () => {
    expect(
      normalizeStackFrame({ name: `java/lang/System$Logger$Level.valueOf` }),
    ).toStrictEqual({
      name: `valueOf`,
      definition: { type: `logical`, name: `java.lang.System$Logger$Level` },
    })
  })

  test(`leaves a native (no-slash) frame location-less`, () => {
    expect(normalizeStackFrame({ name: `Parker::park` })).toStrictEqual({
      name: `Parker::park`,
    })
  })

  test.each([`[ForkJoinPool-1-worker-1 tid=35079]`, `[tid=16387]`])(
    `drops the %s thread frame the threads option roots each stack at`,
    name => {
      expect(normalizeStackFrame({ name })).toBeNull()
    },
  )

  test.each([
    `java.lang.String_[i]`,
    `byte[]_[i]`,
    `java.lang.Object[]_[i]`,
    `java.lang.String_[k]`,
    `byte[]_[k]`,
  ])(
    `drops the %s class frame an allocation event ends its stack with`,
    name => {
      expect(normalizeStackFrame({ name })).toBeNull()
    },
  )

  describe(`with the dot option`, () => {
    test.each([
      `java.lang.String`,
      `java.lang.PublicMethods$Key`,
      `byte[]`,
      `java.lang.Object[][]`,
      `groovy.lang.MetaClassImpl$$Lambda.0x0000007801080990`,
    ])(`drops the %s class frame`, name => {
      expect(normalizeStackFrame({ name })).toBeNull()
    })

    test.each([
      {
        name: `java.util.HashMap.put`,
        expected: { method: `put`, className: `java.util.HashMap` },
      },
      {
        name: `org.jetbrains.kotlin.ir.builders.BuildersKt.IrCallImplWithShape`,
        expected: {
          method: `IrCallImplWithShape`,
          className: `org.jetbrains.kotlin.ir.builders.BuildersKt`,
        },
      },
      {
        name: `org.jetbrains.kotlin.fir.MutableOrEmptyList.box-impl`,
        expected: {
          method: `box-impl`,
          className: `org.jetbrains.kotlin.fir.MutableOrEmptyList`,
        },
      },
      {
        name: `java.lang.invoke.LambdaForm$DMH.0x0000000301008400.invokeStatic`,
        expected: {
          method: `invokeStatic`,
          className: `java.lang.invoke.LambdaForm$DMH.0x0000000301008400`,
        },
      },
      {
        name: `java.util.HashMap.put_[i]`,
        expected: { method: `put`, className: `java.util.HashMap` },
      },
    ])(`locates the $name method frame`, ({ name, expected }) => {
      expect(normalizeStackFrame({ name })).toStrictEqual({
        name: expected.method,
        definition: { type: `logical`, name: expected.className },
      })
    })

    test.each([`tiny_malloc_from_free_list.cold.4`, `Main.main`])(
      `leaves the %s frame location-less because it lacks a package`,
      name => {
        expect(normalizeStackFrame({ name })).toStrictEqual({ name })
      },
    )
  })

  test.each([`_[j]`, `_[i]`, `_[0]`, `_[1]`])(
    `strips the %s compilation annotation`,
    suffix => {
      expect(
        normalizeStackFrame({ name: `java/util/HashMap.put${suffix}` }),
      ).toStrictEqual({
        name: `put`,
        definition: { type: `logical`, name: `java.util.HashMap` },
      })
    },
  )

  test(`formats a signature, restoring the ; the collapsed format escapes as |`, () => {
    expect(
      normalizeStackFrame({
        name: `java/lang/reflect/Method.invoke(Ljava/lang/Object|[Ljava/lang/Object|)Ljava/lang/Object|_[0]`,
      }),
    ).toStrictEqual({
      name: `invoke(Object, Object[])`,
      distinguisher: `: Object`,
      definition: { type: `logical`, name: `java.lang.reflect.Method` },
    })
  })

  test.each([`libasyncProfiler.dylib`, `libasyncProfiler.so`])(
    `drops an allocation hook in %s`,
    library => {
      expect(
        normalizeStackFrame({
          name: `malloc_hook`,
          definition: { type: `logical`, name: library },
        }),
      ).toBeNull()
    },
  )

  test.each([
    { name: `malloc_hook`, library: `libapp.so` },
    { name: `Profiler::timerLoop`, library: `libasyncProfiler.so` },
  ])(`keeps the $name frame in $library`, ({ name, library }) => {
    const frame = {
      name,
      definition: { type: `logical`, name: library },
    } as const

    expect(normalizeStackFrame(frame)).toBe(frame)
  })

  test(`strips the annotation from a native frame without locating it`, () => {
    expect(
      normalizeStackFrame({ name: `Parker::park(bool, long)_[j]` }),
    ).toStrictEqual({ name: `Parker::park(bool, long)` })
  })
})

describe(`categorizeEntry`, () => {
  const { categorizeEntry } = asyncProfilerOriginSpec

  // A version suffix on the shared object is still a native library.
  test.each([`libjvm.dylib`, `libsystem_kernel.dylib`, `libc.so.6`])(
    `the %s shared library is native`,
    path => {
      expect(categorizeEntry(logicalEntry(`f`, path))).toBe(`native`)
    },
  )

  test(`an extension-less native module without a method signature is native`, () => {
    // A wall profile's native module, distinguished from a default-package
    // class by the missing method signature.
    expect(
      categorizeEntry(logicalEntry(`__CFRunLoopRun`, `CoreFoundation`)),
    ).toBe(`native`)
  })

  test.each([
    `vtable stub`,
    `itable stub`,
    `I2C/C2I adapters(0xba)`,
    `zero_blocks`,
  ])(`the HotSpot %s stub is jit`, name => {
    expect(categorizeEntry(logicalEntry(name))).toBe(`jit`)
  })

  test.each([
    // Generated barriers
    `g1_post_barrier_slow`,
    // Collector classes
    `G1ParScanThreadState::trim_queue`,
    `HeapRegionManager::par_iterate`,
    `PSParallelCompact::mark_obj`,
    `ContiguousSpace::compact`,
    `ShenandoahMark::count_liveness`,
    `XBarrierSetRuntime::load_barrier_on_oop_array`,
    // Templates with a return type
    `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>`,
    `HeapWordImpl** HeapRegion::oops_on_memregion_iterate<G1ScanCardClosure, true>`,
    `oopDesc* PSPromotionManager::copy_unmarked_to_survivor_space<false>`,
    // Object iteration with a collector's closure
    `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`,
    `void OopOopIterateDispatch<YoungGenScanClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`,
    `void InstanceMirrorKlass::oop_oop_iterate<narrowOop, G1CMOopClosure>`,
    `void objArrayOopDesc::oop_iterate_range<MarkAndPushClosure>`,
  ])(`the HotSpot collector frame %s is the garbage collector`, name => {
    expect(categorizeEntry(logicalEntry(name))).toBe(`garbage-collector`)
  })

  test.each([
    `G1BarrierSetC2::load_at`,
    `ShenandoahBarrierC2Support::expand`,
    `XBarrierSetC2::load_at`,
    `XBarrierStubC2::entry`,
    `XMLParser::parse`,
    `void WeakProcessor::Task::work<DoNothingClosure>`,
  ])(`the frame %s is not the garbage collector`, name => {
    expect(categorizeEntry(logicalEntry(name))).toBe(`native`)
  })

  test.each([
    [`CompileBroker::compiler_thread_loop`, `libjvm.dylib`],
    [`LinearScan::do_linear_scan`, `libjvm.dylib`],
    [`Compile::Optimize`, undefined],
    [`ShenandoahLoadReferenceBarrierNode::Ideal`, undefined],
  ])(`the HotSpot compiler frame %s is compiler`, (name, path) => {
    expect(categorizeEntry(logicalEntry(name, path))).toBe(`compiler`)
  })

  // The compiler rules match a bare symbol, which a Java method name can
  // satisfy, so a declaring class keeps them off the profiled program.
  test.each([
    [`getNode`, `com.acme.Tree`],
    [`removeNode`, `com.acme.LinkedList`],
    [`TypeAdapter`, `com.google.gson.TypeAdapter`],
    [`GraphBuilder`, `com.acme.GraphBuilder`],
  ])(`the Java method %s is ours, not compiler`, (name, path) => {
    const entry = logicalEntry(name, path)
    expect(categorizeEntry(entry)).toBe(`ours`)
    expect(asyncProfilerOriginSpec.isMarkerEntry(entry)).toBe(false)
  })
})
