import { describe, expect, test } from 'vitest'
import {
  categorizeLinuxEntry,
  isAnonymousMapping,
  mappingReference,
} from './linux.ts'
import { logicalEntry, relativeEntry } from './testing.ts'

describe(`categorizeLinuxEntry`, () => {
  test.each([`[kernel.kallsyms]`, `[vdso]`, `[ext4]`, `vmlinux`])(
    `an address in the kernel's %s mapping is kernel`,
    mapping => {
      expect(categorizeLinuxEntry(logicalEntry(`0x1000`, mapping))).toBe(
        `kernel`,
      )
    },
  )

  test.each([
    `/lib/modules/6.8.0/kernel/fs/ext4/ext4.ko`,
    `/lib/modules/6.8.0/kernel/fs/ext4/ext4.ko.zst`,
  ])(`an address in the kernel module file %s is kernel`, path => {
    expect(categorizeLinuxEntry(relativeEntry(`ext4_readdir`, path))).toBe(
      `kernel`,
    )
  })

  // The kernel also brackets the name of a process's own memory.
  test.each([`//anon`, `[heap]`])(
    `an address in the anonymous mapping %s is jit`,
    mapping => {
      expect(categorizeLinuxEntry(logicalEntry(`0x1000`, mapping))).toBe(`jit`)
    },
  )

  test(`an address in an installed system library is native`, () => {
    const entry = relativeEntry(
      `0x9d200`,
      `/usr/lib/aarch64-linux-gnu/libc.so.6`,
    )

    expect(categorizeLinuxEntry(entry)).toBe(`native`)
  })

  test.each([
    `/src/resize/node_modules/@img/sharp-libvips-linux-arm64/lib/libvips-cpp.so.8.18.6`,
    `/usr/local/lib/node_modules/sharp/lib/libvips-cpp.so.8.18.6`,
  ])(`an address in %s, which npm installed, is third-party`, path => {
    expect(categorizeLinuxEntry(relativeEntry(`0x1ca8b8`, path))).toBe(
      `third-party`,
    )
  })

  test(`an address in the profiled program's own binary is ours`, () => {
    expect(categorizeLinuxEntry(relativeEntry(`0x1234`, `/src/workload`))).toBe(
      `ours`,
    )
  })

  // The profiler resolves every address it has a mapping for, so one it left
  // unattributed is code the recording captured nothing about.
  test(`an address no mapping covered is unknown`, () => {
    expect(categorizeLinuxEntry(relativeEntry(`0x401234`))).toBe(`unknown`)
  })
})

describe(`mappingReference`, () => {
  test.each([`/usr/lib/libc.so.6`, `/src/anon`, `C:\\app\\workload.exe`])(
    `references the file %s`,
    name => {
      expect(mappingReference(name)).toStrictEqual({
        type: `file`,
        urlOrPath: name,
      })
    },
  )

  test.each([`[vdso]`, `vmlinux`, `//anon`, `[anon:v8/code]`])(
    `references %s, which no file backs, by its name`,
    name => {
      expect(mappingReference(name)).toStrictEqual({ type: `logical`, name })
    },
  )

  test.each([`[kernel.kallsyms]`, `[kernel.kallsyms]_text`])(
    `references %s, which is the kernel's own text, by one name`,
    name => {
      expect(mappingReference(name)).toStrictEqual({
        type: `logical`,
        name: `[kernel.kallsyms]`,
      })
    },
  )

  test(`references nothing for a mapping with no name`, () => {
    expect(mappingReference(``)).toBeUndefined()
  })
})

describe(`isAnonymousMapping`, () => {
  test.each([
    `//anon`,
    `/dev/zero (deleted)`,
    `/anon_hugepage (deleted)`,
    `[heap]`,
    `[stack]`,
    `[stack:1234]`,
    `[anon:v8]`,
  ])(`%s is anonymous memory`, mapping => {
    expect(isAnonymousMapping(mapping)).toBe(true)
  })

  test.each([`[vdso]`, `[kernel.kallsyms]`, `/src/anon`])(
    `%s is not anonymous memory`,
    mapping => {
      expect(isAnonymousMapping(mapping)).toBe(false)
    },
  )
})
