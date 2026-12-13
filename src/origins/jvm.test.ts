import { describe, expect, test } from 'vitest'
import {
  categorizeJvmEntry,
  categorizeJvmModule,
  jvmConstructorCategory,
  jvmMatchEntry,
  jvmMethodFrame,
} from './jvm.ts'
import { logicalEntry } from './testing.ts'

describe(`categorizeJvmEntry`, () => {
  test.each([
    `java.util.concurrent.ForkJoinPool`,
    `jdk.internal.ref.PhantomCleanable`,
    `sun.nio.ch.FileChannelImpl`,
    `com.sun.crypto.provider.AESCrypt`,
  ])(`a method of the standard-library class %s is stdlib`, className => {
    expect(categorizeJvmEntry(logicalEntry(`f`, className))).toBe(`stdlib`)
  })

  test.each([
    `kotlin.jvm.internal.Intrinsics`,
    `kotlinx.collections.immutable.PersistentList`,
    `scala.collection.SeqOps`,
    `groovy.lang.MetaClassImpl`,
    `groovyjarjarasm.asm.ClassWriter`,
    `org.codehaus.groovy.runtime.callsite.PojoMetaMethodSite`,
    `org.apache.groovy.json.internal.JsonParserCharArray`,
  ])(`a method of the language-runtime class %s is stdlib`, className => {
    expect(categorizeJvmEntry(logicalEntry(`f`, className))).toBe(`stdlib`)
  })

  test.each([`kotlinfoo.Bar`, `groovyfoo.Bar`])(
    `a method of %s, whose package only starts like a runtime's, is ours`,
    className => {
      expect(categorizeJvmEntry(logicalEntry(`f`, className))).toBe(`ours`)
    },
  )

  // A native library's extension counts only at the end of the location.
  test.each([`org.renaissance.core.Launcher`, `com.acme.so.Helper`])(
    `a method of the application class %s is ours`,
    className => {
      expect(categorizeJvmEntry(logicalEntry(`f`, className))).toBe(`ours`)
    },
  )

  test(`a method of a class in the default package is ours`, () => {
    expect(categorizeJvmEntry(logicalEntry(`main(String[])`, `Main`))).toBe(
      `ours`,
    )
  })

  test.each([`libjvm.dylib`, `libsystem_kernel.dylib`, `libc.so.6`])(
    `a function in the shared library %s is native`,
    library => {
      expect(categorizeJvmEntry(logicalEntry(`f`, library))).toBe(`native`)
    },
  )

  // Only the missing method signature separates a native module from a class in
  // the default package.
  test(`a function without a signature in an extension-less module is native`, () => {
    expect(
      categorizeJvmEntry(logicalEntry(`__CFRunLoopRun`, `CoreFoundation`)),
    ).toBe(`native`)
  })

  test.each([
    `vtable stub`,
    `itable stub`,
    `I2C/C2I adapters(0xba)`,
    `zero_blocks`,
  ])(`the HotSpot stub %s is jit`, name => {
    expect(categorizeJvmEntry(logicalEntry(name))).toBe(`jit`)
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
  ])(`the HotSpot collector function %s is garbage-collector`, name => {
    expect(categorizeJvmEntry(logicalEntry(name))).toBe(`garbage-collector`)
  })

  test.each([
    `G1BarrierSetC2::load_at`,
    `ShenandoahBarrierC2Support::expand`,
    `XBarrierSetC2::load_at`,
    `XBarrierStubC2::entry`,
    `XMLParser::parse`,
    `void WeakProcessor::Task::work<DoNothingClosure>`,
  ])(`the function %s, named like a collector's, is native`, name => {
    expect(categorizeJvmEntry(logicalEntry(name))).toBe(`native`)
  })

  test.each([
    [`CompileBroker::compiler_thread_loop`, `libjvm.dylib`],
    [`LinearScan::do_linear_scan`, `libjvm.dylib`],
    [`Compile::Optimize`, undefined],
    [`ShenandoahLoadReferenceBarrierNode::Ideal`, undefined],
  ])(`the HotSpot compiler function %s in %s is compiler`, (name, library) => {
    expect(categorizeJvmEntry(logicalEntry(name, library))).toBe(`compiler`)
  })

  // The compiler rules match a bare symbol, which a Java method name can
  // satisfy, so a declaring class keeps them off the profiled program.
  test.each([
    [`getNode`, `com.acme.Tree`],
    [`TypeAdapter`, `com.google.gson.TypeAdapter`],
    [`GraphBuilder`, `com.acme.GraphBuilder`],
  ])(
    `the Java method %s of %s, named like a compiler function, is ours`,
    (name, className) => {
      expect(categorizeJvmEntry(logicalEntry(name, className))).toBe(`ours`)
    },
  )

  test.each([`[unknown]`, `[stale_jmethodID]`])(
    `the unresolved frame %s is unknown`,
    name => {
      expect(categorizeJvmEntry(logicalEntry(name))).toBe(`unknown`)
    },
  )
})

describe(`jvmConstructorCategory`, () => {
  test.each([
    [`java.lang.String`, `string`],
    [`java.lang.Class`, `object-shape`],
    [`java.util.regex.Pattern`, `regexp`],
    [`java.lang.Integer`, `number`],
    [`java.lang.Double`, `number`],
    [`java.math.BigDecimal`, `big-number`],
  ])(`categorizes the platform's %s class as %s`, (name, category) => {
    expect(jvmConstructorCategory(name)).toBe(category)
  })

  test.each([`com.example.Widget`, `java.util.HashMap`, `byte[]`])(
    `leaves %s to the format`,
    name => {
      expect(jvmConstructorCategory(name)).toBeUndefined()
    },
  )
})

describe(`jvmMatchEntry`, () => {
  test.each([
    [`JavaKMeans$$Lambda.0x000000b801205218`, `JavaKMeans$$Lambda`],
    [
      `java.lang.invoke.LambdaForm$MH.0x000000e801031800`,
      `java.lang.invoke.LambdaForm$MH`,
    ],
    [
      `java.lang.invoke.LambdaForm$DMH.0x000000e801088800`,
      `java.lang.invoke.LambdaForm$DMH`,
    ],
    [
      `org.codehaus.groovy.reflection.CachedMethod$$InjectedInvoker.0x0000000401121000`,
      `org.codehaus.groovy.reflection.CachedMethod$$InjectedInvoker`,
    ],
  ])(
    `strips the runtime address of the hidden class %s`,
    (className, expected) => {
      expect(
        jvmMatchEntry(logicalEntry(`invoke(Object)`, className)),
      ).toStrictEqual({ location: expected })
    },
  )

  test(`strips the runtime address a heap dump appends to a class's name`, () => {
    expect(
      jvmMatchEntry(logicalEntry(`JavaKMeans$$Lambda+0x000000b801205218`)),
    ).toStrictEqual({ name: `JavaKMeans$$Lambda` })
  })

  test(`strips the runtime address of a transition stub`, () => {
    expect(jvmMatchEntry(logicalEntry(`I2C/C2I adapters(0xba)`))).toStrictEqual(
      { name: `I2C/C2I adapters` },
    )
  })

  test(`strips the random ID of an extracted jansi library`, () => {
    expect(
      jvmMatchEntry(
        logicalEntry(
          `Java_org_fusesource_jansi_internal_CLibrary_init`,
          `jansi-2.4.0-a2f0bf3ff9fce776-libjansi.jnilib`,
        ),
      ),
    ).toStrictEqual({ location: `jansi-2.4.0-libjansi.jnilib` })
  })
})

describe(`jvmMethodFrame`, () => {
  test.each([
    {
      descriptor: `(Ljava/lang/Object;[[Ljava/lang/Object;IJ)V`,
      expected: {
        name: `run(Object, Object[][], int, long)`,
        distinguisher: `: void`,
      },
    },
    {
      descriptor: `()[Ljava/util/Map;`,
      expected: { name: `run()`, distinguisher: `: Map[]` },
    },
  ])(
    `formats the types of the descriptor $descriptor in Java source syntax`,
    ({ descriptor, expected }) => {
      expect(jvmMethodFrame(`run`, descriptor)).toStrictEqual(expected)
    },
  )

  test.each([
    { scenario: `an absent descriptor`, descriptor: `` },
    { scenario: `an unterminated descriptor`, descriptor: `(I` },
    {
      scenario: `async-profiler's descriptor of a function that is not Java`,
      descriptor: `()L;`,
    },
  ])(`keeps the bare name for $scenario`, ({ descriptor }) => {
    expect(jvmMethodFrame(`run`, descriptor)).toStrictEqual({ name: `run` })
  })
})

describe(`categorizeJvmModule`, () => {
  test.each([
    [`java.xml`, `stdlib`],
    [`jdk.jfr`, `stdlib`],
    [`javaparser.core`, undefined],
  ])(`the module %s is %s`, (module, category) => {
    expect(categorizeJvmModule(module)).toBe(category)
  })
})
