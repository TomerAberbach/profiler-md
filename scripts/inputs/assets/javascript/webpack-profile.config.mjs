import webpack from 'webpack'
import production from './webpack.prod.js'

export default {
  ...production,
  plugins: [
    ...production.plugins,
    new webpack.debug.ProfilingPlugin({ outputPath: `/out/events.json` }),
  ],
}
