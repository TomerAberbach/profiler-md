import { describe, expect, test } from 'vitest'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { determineOrigin, logicalEntry, relativeEntry } from '../testing.ts'
import { dotnetTraceOriginSpec } from './dotnet-trace.ts'

describe(`detection`, () => {
  test.each([
    `System.Private.CoreLib!System.AppContext.Setup(wchar**,wchar**,int32)`,
    `UNMANAGED_CODE_TIME`,
  ])(`detects dotnet-trace by its %s frame`, name => {
    expect(
      determineOrigin({
        format: `speedscope`,
        entries: [relativeEntry(name)],
      }),
    ).toBe(`dotnet-trace`)
  })

  test(`detects dotnet-trace by the TraceEvent library's exporter origin hint`, () => {
    expect(
      determineOrigin({
        format: `speedscope`,
        entries: [relativeEntry(`main()`)],
        hint: `Microsoft.Diagnostics.Tracing.TraceEvent@3.0.7.0`,
      }),
    ).toBe(`dotnet-trace`)
  })

  test(`a bang-less speedscope frame doesn't trigger dotnet-trace`, () => {
    expect(
      determineOrigin({
        format: `speedscope`,
        entries: [relativeEntry(`main()`)],
      }),
    ).toBe(`unknown`)
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = dotnetTraceOriginSpec

  test(`splits a managed frame into method name and declaring-type location`, () => {
    expect(
      normalizeStackFrame({
        name: `System.Private.CoreLib!System.AppContext.Setup(wchar**,wchar**,int32)`,
      }),
    ).toStrictEqual({
      name: `Setup(wchar**, wchar**, int32)`,
      definition: { type: `logical`, name: `System.AppContext` },
    })
  })

  test(`assembly casing doesn't affect the split (TraceEvent emits both)`, () => {
    expect(
      normalizeStackFrame({
        name: `system.private.corelib!System.AppContext.Setup(wchar**,wchar**,int32)`,
      }),
    ).toStrictEqual({
      name: `Setup(wchar**, wchar**, int32)`,
      definition: { type: `logical`, name: `System.AppContext` },
    })
  })

  test(`simplifies class parameter types to their simple names`, () => {
    expect(
      normalizeStackFrame({
        name: `System.Private.CoreLib!System.String.Concat(class System.String,class System.String)`,
      }),
    ).toStrictEqual({
      name: `Concat(String, String)`,
      definition: { type: `logical`, name: `System.String` },
    })
  })

  test(`drops value class modifiers and qualification from struct parameters`, () => {
    expect(
      normalizeStackFrame({
        name: `System.Private.CoreLib!System.Threading.Tasks.Task.Wait(int32,value class System.Threading.CancellationToken)`,
      }),
    ).toStrictEqual({
      name: `Wait(int32, CancellationToken)`,
      definition: { type: `logical`, name: `System.Threading.Tasks.Task` },
    })
  })

  test(`keeps generic and nested types intact in the location`, () => {
    expect(
      normalizeStackFrame({
        name: `System.Private.CoreLib!System.Collections.Generic.Dictionary\`2[System.__Canon,System.__Canon].FindValue(!0)`,
      }),
    ).toStrictEqual({
      name: `FindValue(!0)`,
      definition: {
        type: `logical`,
        name: `System.Collections.Generic.Dictionary\`2[System.__Canon,System.__Canon]`,
      },
    })
  })

  test(`keeps a constructor's leading dot with the method name`, () => {
    expect(
      normalizeStackFrame({
        name: `System.Private.CoreLib!System.Diagnostics.Tracing.NativeRuntimeEventSource..ctor()`,
      }),
    ).toStrictEqual({
      name: `.ctor()`,
      definition: {
        type: `logical`,
        name: `System.Diagnostics.Tracing.NativeRuntimeEventSource`,
      },
    })
  })

  test(`compiler-generated local functions keep their mangled method name`, () => {
    expect(
      normalizeStackFrame({
        name: `System.Console!System.Console.<get_Out>g__EnsureInitialized|26_0()`,
      }),
    ).toStrictEqual({
      name: `<get_Out>g__EnsureInitialized|26_0()`,
      definition: { type: `logical`, name: `System.Console` },
    })
  })

  test.each([
    `Process64 Process(76492) (76492) Args: `,
    `(Non-Activities)`,
    `Threads`,
    `Thread (22921464)`,
    `CPU_TIME`,
  ])(`drops the %s pseudo-frame`, name => {
    expect(normalizeStackFrame({ name })).toBeNull()
  })

  test(`keeps the unmanaged-time bucket as a location-less frame`, () => {
    const input: StackFrame = { name: `UNMANAGED_CODE_TIME` }

    expect(normalizeStackFrame(input)).toBe(input)
  })

  test(`leaves an unknown-assembly frame location-less`, () => {
    const input: StackFrame = { name: `?!?` }

    expect(normalizeStackFrame(input)).toBe(input)
  })

  test(`falls back to the lowercased assembly for a type-less function`, () => {
    expect(normalizeStackFrame({ name: `Profile!main()` })).toStrictEqual({
      name: `main()`,
      definition: { type: `logical`, name: `profile` },
    })
  })

  test(`leaves an already-located frame unchanged`, () => {
    const input: StackFrame = {
      name: `Profile!Profile.Program.Main()`,
      definition: { type: `file`, urlOrPath: `Program.cs` },
    }

    expect(normalizeStackFrame(input)).toBe(input)
  })
})

describe(`categorizeEntry`, () => {
  const { categorizeEntry } = dotnetTraceOriginSpec

  test.each([
    `System.AppContext`,
    `System.Collections.Generic.Dictionary\`2[System.__Canon,System.__Canon]`,
    `Microsoft.FSharp.Collections.SeqModule`,
  ])(`the runtime/framework %s type is stdlib`, type => {
    expect(categorizeEntry(logicalEntry(`f`, type))).toBe(`stdlib`)
  })

  test(`application namespaces are ours`, () => {
    expect(categorizeEntry(logicalEntry(`Main`, `Profile.Program`))).toBe(
      `ours`,
    )
  })

  test(`NuGet dependencies fall to ours (no marker distinguishes them)`, () => {
    expect(
      categorizeEntry(
        logicalEntry(`ParseValue`, `Newtonsoft.Json.JsonTextReader`),
      ),
    ).toBe(`ours`)
  })

  test(`a framework-prefix lookalike type is not stdlib`, () => {
    expect(categorizeEntry(logicalEntry(`Run`, `SystemUtils`))).toBe(`ours`)
  })

  // CoreCLR's own compiled code, outside the managed stack.
  test(`the location-less UNMANAGED_CODE_TIME frame is native`, () => {
    expect(categorizeEntry(logicalEntry(`UNMANAGED_CODE_TIME`))).toBe(`native`)
  })

  // TraceEvent resolved neither the assembly nor the method, which says
  // nothing about what the code is.
  test(`the unknown-assembly ?!? frame is unknown`, () => {
    expect(categorizeEntry(logicalEntry(`?!?`))).toBe(`unknown`)
  })
})

describe(`matchEntry`, () => {
  const { matchEntry } = dotnetTraceOriginSpec

  test(`strips the method table addresses from a signature`, () => {
    expect(
      matchEntry(
        logicalEntry(
          `Regex2_Scan(pMT: 0x105526b78, pMT: 0x104f4f7f0<wchar>)`,
          `dynamicClass`,
        ),
      ),
    ).toStrictEqual({ name: `Regex2_Scan(pMT, pMT<wchar>)` })
  })

  test(`an entry without an address has no entry match`, () => {
    expect(
      matchEntry(logicalEntry(`Main(String[])`, `Profile.Program`)),
    ).toBeUndefined()
  })
})
