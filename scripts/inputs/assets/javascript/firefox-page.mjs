import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync } from 'node:fs'
import { connect } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { env, exit } from 'node:process'
import { setTimeout as sleep } from 'node:timers/promises'
import { serveWorkloadPage, workloadScript } from './chrome-workload.mjs'

/**
 * Launches a headless Firefox with {@link serveWorkloadPage}'s page open. The
 * caller quits it with the returned function.
 */
export const launchWorkloadPage = async firefox => {
  const { browser, exitWhenBrowserStops } = launchFirefox(
    firefox,
    mkdtempSync(join(tmpdir(), `firefox-profile-`)),
    [`--marionette`],
  )
  const marionette = await Marionette.connect()
  await marionette.send(`WebDriver:NewSession`)
  await marionette.send(`WebDriver:SetTimeouts`, { script: 600_000 })
  await marionette.send(`WebDriver:Navigate`, {
    url: await serveWorkloadPage(),
  })

  const quit = async () => {
    browser.off(`exit`, exitWhenBrowserStops)
    const browserExit = once(browser, `exit`)
    // Not awaited, because Firefox can quit without a reply.
    void Promise.allSettled([marionette.send(`Marionette:Quit`)])
    await browserExit
  }
  return { marionette, quit }
}

/**
 * Launches a headless Firefox with the profile directory, and exits if the
 * browser stops while `exitWhenBrowserStops` listens for its exit.
 */
export const launchFirefox = (firefox, profile, args) => {
  const browser = spawn(
    firefox,
    [`--headless`, `--no-remote`, `--profile`, profile, ...args],
    {
      stdio: `inherit`,
      // Marionette otherwise refuses to run a script in the browser itself.
      env: { ...env, MOZ_REMOTE_ALLOW_SYSTEM_ACCESS: `1` },
    },
  )
  const exitWhenBrowserStops = () => {
    console.error(`Firefox stopped before the capture ended`)
    exit(1)
  }
  browser.once(`exit`, exitWhenBrowserStops)
  return { browser, exitWhenBrowserStops }
}

/** Runs the workload on the page {@link launchWorkloadPage} opened. */
export const runInPage = (marionette, data, passes, options = {}) =>
  // A script element runs its text in the page itself, unlike a script
  // Marionette evaluates, which runs in a sandbox with its own globals.
  marionette.send(`WebDriver:ExecuteScript`, {
    script: `const script = document.createElement('script')
    script.textContent = arguments[0]
    document.head.append(script)`,
    args: [workloadScript(data, passes, options)],
  })

/**
 * A client of Marionette, Firefox's automation protocol. It runs a script with
 * the browser's own privileges, which the profiler's API requires and WebDriver
 * does not grant.
 */
class Marionette {
  #socket
  #buffer = Buffer.alloc(0)
  #lastId = 0
  #pending = new Map()

  constructor(socket) {
    this.#socket = socket
    socket.on(`data`, data => this.#receive(data))
  }

  /** Resolves once Firefox accepts a connection. */
  static async connect() {
    for (;;) {
      const socket = connect(MARIONETTE_PORT, `127.0.0.1`)
      const connected = await new Promise(resolve => {
        socket.once(`connect`, () => resolve(true))
        socket.once(`error`, () => resolve(false))
      })
      if (connected) {
        return new Marionette(socket)
      }
      await sleep(200)
    }
  }

  send(name, parameters = {}) {
    const id = ++this.#lastId
    const message = JSON.stringify([0, id, name, parameters])
    this.#socket.write(`${Buffer.byteLength(message)}:${message}`)
    return new Promise((resolve, reject) => {
      this.#pending.set(id, { resolve, reject })
    })
  }

  /** Runs the body of an async function in the browser itself. */
  async runInBrowser(body, args = []) {
    await this.send(`Marionette:SetContext`, { value: `chrome` })
    await this.send(`WebDriver:ExecuteAsyncScript`, {
      script: `const done = arguments[arguments.length - 1];
        (async (...args) => { ${body} })(...arguments).then(() => done(), error => done(String(error)))`,
      args,
    }).then(({ value }) => {
      if (value) {
        throw new Error(value)
      }
    })
    await this.send(`Marionette:SetContext`, { value: `content` })
  }

  /** Each message is its length in bytes, a colon, and a JSON array. */
  #receive(data) {
    this.#buffer = Buffer.concat([this.#buffer, data])
    for (;;) {
      const colon = this.#buffer.indexOf(`:`)
      const end = colon + 1 + Number(this.#buffer.subarray(0, colon))
      if (colon === -1 || this.#buffer.length < end) {
        return
      }
      const message = JSON.parse(this.#buffer.subarray(colon + 1, end))
      this.#buffer = this.#buffer.subarray(end)
      // The greeting is an object, not an array.
      if (Array.isArray(message)) {
        const [, id, error, result] = message
        const { resolve, reject } = this.#pending.get(id)
        this.#pending.delete(id)
        if (error) {
          reject(new Error(`${error.error}: ${error.message}`))
        } else {
          resolve(result)
        }
      }
    }
  }
}

const MARIONETTE_PORT = 2828
