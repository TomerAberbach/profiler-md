import { readFileSync } from 'node:fs'
import { argv, exit } from 'node:process'
import { launchWorkloadPage, runInPage } from './firefox-page.mjs'

const [jsonPath, firefox, features, passes, out] = argv.slice(2)
if (!out) {
  console.error(
    `usage: firefox.mjs <json-file> <firefox> <features> <passes> <out>`,
  )
  exit(2)
}

const { marionette, quit } = await launchWorkloadPage(firefox)
await marionette.runInBrowser(
  `await Services.profiler.StartProfiler(2 ** 24, 1, args[0], ['GeckoMain'])`,
  [features.split(`,`)],
)
await runInPage(
  marionette,
  JSON.parse(readFileSync(jsonPath, `utf8`)),
  Number(passes),
  { resetEachPass: true },
)
await marionette.runInBrowser(
  `await Services.profiler.Pause()
   await IOUtils.writeJSON(args[0], await Services.profiler.getProfileDataAsync())
   await Services.profiler.StopProfiler()`,
  [out],
)
await quit()
exit(0)
