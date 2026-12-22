import { describe, expect, test } from 'vitest'
import { speedscopeFormatSpec } from '../../formats/speedscope/index.ts'
import type { SpeedscopeProfile } from '../../formats/speedscope/parse.ts'
import {
  makeSampledProfile,
  makeSpeedscopeProfile,
} from '../../formats/speedscope/testing.ts'
import { convertJsonToMd } from '../../formats/testing.ts'
import type { StackFrame } from '../../modalities/stack-frame.ts'
import { normalizeProfileToMdOptions } from '../../options.ts'
import { categoryTables } from '../../testing.ts'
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
      module: `system.private.corelib`,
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
      module: `system.private.corelib`,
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
      module: `system.private.corelib`,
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
      module: `system.private.corelib`,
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
      module: `system.private.corelib`,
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
      module: `system.private.corelib`,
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
      module: `system.console`,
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
      module: `profile`,
    })
  })

  test(`simplifies the parameters of a nettrace method and lowercases its assembly`, () => {
    expect(
      normalizeStackFrame({
        name: `Parse(class System.String,valuetype System.Span\`1<char>)`,
        definition: { type: `logical`, name: `System.Number` },
        module: `System.Private.CoreLib`,
      }),
    ).toStrictEqual({
      name: `Parse(String, Span\`1<char>)`,
      definition: { type: `logical`, name: `System.Number` },
      module: `system.private.corelib`,
    })
  })

  test.each([
    {
      name: `instance void [System.Linq] System.Linq.Lookup\`2[System.Int32,System.__Canon]::Resize()[Tier0]`,
      expected: {
        name: `Resize()`,
        definition: {
          type: `logical`,
          name: `System.Linq.Lookup\`2[System.Int32,System.__Canon]`,
        },
        module: `system.linq`,
      },
    },
    {
      name: `class [System.Runtime]System.Type [App] Work::TypeOf(class [System.Runtime]System.Object)[OptimizedTier1]`,
      expected: {
        name: `TypeOf(Object)`,
        definition: { type: `logical`, name: `Work` },
        module: `app`,
      },
    },
  ])(`splits the perf map name $name`, ({ name, expected }) => {
    expect(
      normalizeStackFrame({
        name,
        definition: { type: `file`, urlOrPath: `/memfd:doublemapper` },
      }),
    ).toStrictEqual(expected)
  })

  test(`takes the assembly of precompiled code from its file`, () => {
    const input: StackFrame = {
      name: `0x1234`,
      definition: {
        type: `file`,
        urlOrPath: `/usr/share/dotnet/shared/System.Private.CoreLib.dll`,
      },
    }

    expect(normalizeStackFrame(input)).toStrictEqual({
      ...input,
      module: `system.private.corelib`,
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

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = dotnetTraceOriginSpec

  test.each([
    `System.AppContext`,
    `System.Collections.Generic.Dictionary\`2[System.__Canon,System.__Canon]`,
    `Microsoft.FSharp.Collections.SeqModule`,
  ])(`the runtime/framework %s type is stdlib`, type => {
    expect(categorizeFunction(logicalEntry(`f`, type))).toBe(`stdlib`)
  })

  test(`application namespaces are ours`, () => {
    expect(categorizeFunction(logicalEntry(`Main`, `Profile.Program`))).toBe(
      `ours`,
    )
  })

  test(`a type of an uncategorized assembly outside the framework's namespaces is ours`, () => {
    expect(
      categorizeFunction({
        ...logicalEntry(`ParseValue`, `Newtonsoft.Json.JsonTextReader`),
        module: { name: `newtonsoft.json` },
      }),
    ).toBe(`ours`)
  })

  test(`a framework-prefix lookalike type is not stdlib`, () => {
    expect(categorizeFunction(logicalEntry(`Run`, `SystemUtils`))).toBe(`ours`)
  })

  // CoreCLR's own compiled code, outside the managed stack.
  test(`the location-less UNMANAGED_CODE_TIME frame is native`, () => {
    expect(categorizeFunction(logicalEntry(`UNMANAGED_CODE_TIME`))).toBe(
      `native`,
    )
  })

  // TraceEvent resolved neither the assembly nor the method, which says
  // nothing about what the code is.
  test(`the unknown-assembly ?!? frame is unknown`, () => {
    expect(categorizeFunction(logicalEntry(`?!?`))).toBe(`unknown`)
  })

  test(`an address no method or mapped file contains is unknown`, () => {
    expect(categorizeFunction(logicalEntry(`0x10a4a44ec`))).toBe(`unknown`)
  })

  test.each([
    logicalEntry(`GetName(Object)`, `dynamicClass`),
    logicalEntry(`Go(Regex, Span\`1<char>)`, `dynamicClass.Regex1`),
    relativeEntry(`0x3c`, `/memfd:doublemapper`),
  ])(`$name in memory the runtime generates code in is jit`, entry => {
    expect(categorizeFunction(entry)).toBe(`jit`)
  })

  test.each([
    `/usr/share/dotnet/dotnet`,
    `/usr/share/dotnet/shared/Microsoft.NETCore.App/10.0.0/libcoreclr.so`,
    `/usr/lib/aarch64-linux-gnu/libc.so.6`,
  ])(`an address in %s is native`, path => {
    expect(categorizeFunction(relativeEntry(`0x1234`, path))).toBe(`native`)
  })

  test(`a kernel function is kernel`, () => {
    expect(categorizeFunction(logicalEntry(`do_futex`, `vmlinux`))).toBe(
      `kernel`,
    )
  })
})

describe(`moduleCategorizer`, () => {
  const options = normalizeProfileToMdOptions({ baseURL: `/project` })

  test.each([
    `Contoso.Web!Contoso.Web.Program.Main()`,
    `Contoso.Web!Contoso.Web.Program.Main(class System.String[])`,
    `Contoso.Web!Program.<Main>$(class System.String[])`,
    `Contoso.Web!Contoso.Web.Program.<Main>(class System.String[])`,
    `Contoso.Web!Program.main(class System.String[])`,
    `Contoso.Web!<StartupCode$Contoso-Web>.$Program.main@()`,
  ])(`categorizes assemblies by the entry point %s`, entryPoint => {
    const md = convertJsonToMd(
      speedscopeFormatSpec,
      makeThreads([
        [entryPoint],
        [entryPoint, `contoso.data!Contoso.Data.Store.Load()`],
        [entryPoint, `Newtonsoft.Json!Newtonsoft.Json.JsonConvert.Parse()`],
        [entryPoint, `FSharp.Core!<StartupCode$FSharp-Core>.Prim.Run()`],
      ]),
      options,
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Ours`, '%': `50.0%`, Samples: `2`, Time: `2.0ms` },
        {
          Category: `Standard library`,
          '%': `25.0%`,
          Samples: `1`,
          Time: `1.0ms`,
        },
        { Category: `Third-party`, '%': `25.0%`, Samples: `1`, Time: `1.0ms` },
      ],
    ])
  })

  test(`categorizes a framework namespace as stdlib in an assembly named unlike the framework's`, () => {
    const md = convertJsonToMd(
      speedscopeFormatSpec,
      makeThreads([
        [
          `Contoso.App!Contoso.App.Program.Main()`,
          `WindowsBase!System.Windows.Threading.Dispatcher.Run()`,
        ],
      ]),
      options,
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        {
          Category: `Standard library`,
          '%': `100.0%`,
          Samples: `1`,
          Time: `1.0ms`,
        },
      ],
    ])
  })

  test(`categorizes a thread's assemblies by the entry point of another thread`, () => {
    const md = convertJsonToMd(
      speedscopeFormatSpec,
      makeThreads(
        [[`Contoso.Web!Program.Main()`]],
        [
          [
            `System.Private.CoreLib!System.Threading.Thread.StartCallback()`,
            `Newtonsoft.Json!Newtonsoft.Json.JsonConvert.Parse()`,
          ],
        ],
      ),
      options,
    )

    expect(categoryTables(md)).toStrictEqual([
      [{ Category: `Ours`, '%': `100.0%`, Samples: `1`, Time: `1.0ms` }],
      [{ Category: `Third-party`, '%': `100.0%`, Samples: `1`, Time: `1.0ms` }],
    ])
  })

  test(`categorizes assemblies by entry points that share a name and a type name`, () => {
    const roots = [
      `Contoso.Web!Program.Main()`,
      `Contoso.Worker!Program.Main()`,
    ]

    const md = convertJsonToMd(
      speedscopeFormatSpec,
      makeThreads([
        [...roots, `Contoso.Data!Contoso.Data.Store.Load()`],
        [...roots, `Newtonsoft.Json!Newtonsoft.Json.JsonConvert.Parse()`],
      ]),
      options,
    )

    expect(categoryTables(md)).toStrictEqual([
      [
        { Category: `Ours`, '%': `50.0%`, Samples: `1`, Time: `1.0ms` },
        { Category: `Third-party`, '%': `50.0%`, Samples: `1`, Time: `1.0ms` },
      ],
    ])
  })

  test.each([
    {
      scenario: `no entry point`,
      roots: [`System.Private.CoreLib!System.Threading.Thread.StartCallback()`],
    },
    {
      scenario: `the entry point of a test host`,
      roots: [
        `testhost!Microsoft.VisualStudio.TestPlatform.TestHost.Program.Main(class System.String[])`,
      ],
    },
    {
      scenario: `the entry point of the xUnit console runner`,
      roots: [
        `xunit.console!Xunit.ConsoleClient.Program.Main(class System.String[])`,
      ],
    },
    {
      scenario: `the entry point of the NUnit console runner`,
      roots: [
        `nunit4-console!NUnit.ConsoleRunner.Program.Main(class System.String[])`,
      ],
    },
    {
      scenario: `the entry point BenchmarkDotNet generates`,
      roots: [
        `Job-ABCDEF!BenchmarkDotNet.Autogenerated.UniqueProgramName.Main(class System.String[])`,
      ],
    },
    {
      scenario: `entry points in unrelated assemblies`,
      roots: [`Contoso.Web!Program.Main()`, `Fabrikam!Program.Main()`],
    },
  ])(
    `categorizes every other assembly as ours given $scenario`,
    ({ roots }) => {
      const md = convertJsonToMd(
        speedscopeFormatSpec,
        makeThreads([
          [...roots, `Contoso.Data!Contoso.Data.Store.Load()`],
          [...roots, `Newtonsoft.Json!Newtonsoft.Json.JsonConvert.Parse()`],
        ]),
        options,
      )

      expect(categoryTables(md)).toStrictEqual([
        [{ Category: `Ours`, '%': `100.0%`, Samples: `2`, Time: `2.0ms` }],
      ])
    },
  )
})

/**
 * Makes a speedscope input with a profile per thread. Each thread's call stacks
 * are in caller to callee order and take one millisecond each.
 */
const makeThreads = (...threads: string[][][]): SpeedscopeProfile => {
  const names = [...new Set(threads.flat(2))]
  return {
    ...makeSpeedscopeProfile({
      frames: names.map(name => ({ name })),
      profiles: threads.map((callStacks, index) =>
        makeSampledProfile({
          name: `Thread (${index})`,
          samples: callStacks.map(callStack =>
            callStack.map(name => names.indexOf(name)),
          ),
          weights: callStacks.map(() => 1),
        }),
      ),
    }),
    exporter: `Microsoft.Diagnostics.Tracing.TraceEvent@3.0.7.0`,
  }
}

describe(`matchEntry`, () => {
  const { matchEntry } = dotnetTraceOriginSpec

  test.each([
    {
      name: `Regex2_Scan(pMT: 0x105526b78, pMT: 0x104f4f7f0<wchar>)`,
      match: `Regex2_Scan(pMT, pMT<wchar>)`,
    },
    {
      name: `lambda_method3(Closure /* MT: 0xffff4418d308 */, object)`,
      match: `lambda_method3(Closure /* MT */, object)`,
    },
  ])(`strips the method table addresses from $name`, ({ name, match }) => {
    expect(matchEntry(logicalEntry(name, `dynamicClass`))).toStrictEqual({
      name: match,
    })
  })

  test(`an entry without an address has no entry match`, () => {
    expect(
      matchEntry(logicalEntry(`Main(String[])`, `Profile.Program`)),
    ).toBeUndefined()
  })
})
