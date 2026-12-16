import { describe, expect, test } from 'vitest'
import { categorizeCPythonEntry, cpythonMatchEntry } from './cpython.ts'
import { relativeEntry } from './testing.ts'

describe(`categorizeCPythonEntry`, () => {
  test.each([
    `<frozen runpy>`,
    `/usr/lib/python3.12/asyncio/base_events.py`,
    `/root/.pyenv/versions/3.11.4/lib/python3.11/json/decoder.py`,
  ])(`the interpreter's own module %s is stdlib`, path => {
    expect(categorizeCPythonEntry(relativeEntry(`f`, path))).toBe(`stdlib`)
  })

  test.each([
    `/app/.venv/lib/python3.12/site-packages/flask/app.py`,
    `/usr/lib/python3/dist-packages/yaml/loader.py`,
  ])(`the installed package source %s is third-party`, path => {
    expect(categorizeCPythonEntry(relativeEntry(`f`, path))).toBe(`third-party`)
  })

  test(`a compiled extension module of an installed package is third-party`, () => {
    const entry = relativeEntry(
      `CPyDef_black___main`,
      `/venv/lib/python3.11/site-packages/30fcd23745efe32ce681__mypyc.cpython-311-x86_64-linux-gnu.so`,
    )

    expect(categorizeCPythonEntry(entry)).toBe(`third-party`)
  })

  test.each([
    `libc.so.6`,
    `/usr/lib/x86_64-linux-gnu/libc.so.6`,
    `/usr/local/lib/libpython3.12.so.1.0`,
  ])(`a function in the shared library %s is native`, path => {
    expect(categorizeCPythonEntry(relativeEntry(`PyObject_Call`, path))).toBe(
      `native`,
    )
  })

  test(`a function without a location is native`, () => {
    expect(categorizeCPythonEntry(relativeEntry(`0x7f3a1b2c`))).toBe(`native`)
  })

  test(`a source outside the interpreter and its packages is ours`, () => {
    expect(categorizeCPythonEntry(relativeEntry(`f`, `script.py`))).toBe(`ours`)
  })
})

describe(`cpythonMatchEntry`, () => {
  test.each([
    [
      `<built-in method __new__ of type object at 0x942fc8>`,
      `<built-in method __new__ of type object>`,
    ],
    [`<function Random.seed at 0xffff8593b240>`, `<function Random.seed>`],
  ])(`strips the address from %s`, (name, expected) => {
    expect(cpythonMatchEntry({ name })).toStrictEqual({ name: expected })
  })

  test(`matches a name with no address by itself`, () => {
    expect(
      cpythonMatchEntry({ name: `<built-in method builtins.len>` }),
    ).toBeUndefined()
  })
})
