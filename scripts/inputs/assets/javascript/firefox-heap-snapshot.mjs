import { readFileSync } from 'node:fs'
import { argv, exit } from 'node:process'
import { launchWorkloadPage, runInPage } from './firefox-page.mjs'

const [jsonPath, firefox, out] = argv.slice(2)
if (!out) {
  console.error(
    `usage: firefox-heap-snapshot.mjs <json-file> <firefox> <out.fxsnapshot>`,
  )
  exit(2)
}

/**
 * Runs in the page's process with the browser's own privileges. A debugger of
 * the page limits the snapshot to the page, as DevTools' Memory panel does. It
 * must be in another compartment than the page.
 */
const SAVE_SNAPSHOT = `
  const save = () => {
    const { addDebuggerToGlobal } = ChromeUtils.importESModule(
      'moz-src:///devtools/platform/jsdebugger.sys.mjs')
    const sandbox = Cu.Sandbox(
      Services.scriptSecurityManager.getSystemPrincipal(),
      { freshCompartment: true })
    addDebuggerToGlobal(sandbox)
    return ChromeUtils.saveHeapSnapshot({
      debugger: new sandbox.Debugger(content),
    })
  }
  try {
    sendAsyncMessage('snapshot', { path: save() })
  } catch (error) {
    sendAsyncMessage('snapshot', { error: String(error) })
  }`

const { marionette, quit } = await launchWorkloadPage(firefox)
await runInPage(marionette, JSON.parse(readFileSync(jsonPath, `utf8`)), 1)
await marionette.runInBrowser(
  // Firefox opens the file a page's process writes a snapshot to only while
  // DevTools is open, which this call states it is.
  `ChromeUtils.notifyDevToolsOpened()
   const { messageManager } = gBrowser.selectedBrowser
   const saved = new Promise(resolve =>
     messageManager.addMessageListener('snapshot', ({ data }) => resolve(data)))
   messageManager.loadFrameScript(
     'data:text/javascript,' + encodeURIComponent(args[0]), false)
   const { path, error } = await saved
   if (error) {
     throw error
   }
   await IOUtils.move(path, args[1])`,
  [SAVE_SNAPSHOT, out],
)
await quit()
exit(0)
