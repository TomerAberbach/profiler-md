# API

The API accepts the same inputs and options as the CLI: pass a profile (or two,
to diff) and get Markdown back. Every function has a sync and an async variant.
The async variants accept a `Blob`, so large profiles stream instead of loading
into memory.

## Converting

The API auto-detects the format and origin by default:

```js
import { openAsBlob, readFileSync } from 'node:fs'
import { profileToMd, profileToMdAsync } from 'profiler-md'

// Async (streams the input)
console.log(await profileToMdAsync(await openAsBlob(`example.cpuprofile`)))
console.log(await profileToMdAsync(await openAsBlob(`example.pprof`)))

// Sync
console.log(profileToMd(readFileSync(`example.cpuprofile`, `utf8`)))
console.log(profileToMd(readFileSync(`example.pprof`)))
```

Pass an object to specify the format or origin explicitly:

```js
console.log(
  await profileToMdAsync({
    data: await openAsBlob(`example.pprof`),
    format: `pprof`,
  }),
)
console.log(
  await profileToMdAsync({
    data: await openAsBlob(`example.cpuprofile`),
    origin: `deno`,
  }),
)
console.log(
  profileToMd({
    data: readFileSync(`example.pprof`),
    format: `pprof`,
    origin: `node-pprof`,
  }),
)
```

The same object takes a `name` for the data's source. It's used for detecting
the format when the data is ambiguous and for stating which of a diff's inputs
failed:

```js
console.log(
  await profileToMdAsync({
    data: await openAsBlob(`example.collapsed`),
    name: `example.collapsed`,
  }),
)

// Error: base.pprof: pprof: invalid protobuf encoding: …
console.log(
  await diffProfilesAsync(
    { data: await openAsBlob(`base.pprof`), name: `base.pprof` },
    { data: await openAsBlob(`current.pprof`), name: `current.pprof` },
  ),
)
```

## Diffing

Diff two profiles or two heap snapshots:

```js
import { openAsBlob, readFileSync } from 'node:fs'
import { diffProfiles, diffProfilesAsync } from 'profiler-md'

// Async, auto-detect
console.log(
  await diffProfilesAsync(
    await openAsBlob(`base.cpuprofile`),
    await openAsBlob(`current.cpuprofile`),
  ),
)
console.log(
  await diffProfilesAsync(
    await openAsBlob(`base.heapsnapshot`),
    await openAsBlob(`current.heapsnapshot`),
  ),
)

// Sync, explicit format
console.log(
  diffProfiles(
    { data: readFileSync(`base.pprof`), format: `pprof` },
    { data: readFileSync(`current.pprof`), format: `pprof` },
  ),
)
```

## Options

All functions take an options object as their last argument. The default for
each callback option is exported so a custom callback can build on it:

```js
import { openAsBlob } from 'node:fs'
import {
  defaultCategorizeFunctions,
  defaultMatchEntry,
  defaultShowEntry,
  diffProfilesAsync,
  profileToMdAsync,
} from 'profiler-md'

const options = {
  // Show the top 10 functions of each ranking instead of the default 20.
  topN: 10,
  // Break a ranking down by category, one subsection per category accounting
  // for at least 5% of the shown functions instead of the default 1%. Pass 0 to
  // break down every category.
  minCategoryShare: 0.05,
  // Make paths relative to a custom base URL or directory, or pass `auto` to
  // infer one from the locations of the program's own code.
  baseURL: `/path/to/project`,
  // Throw when a compressed input decompresses to more than 1 GiB. Set this when
  // converting inputs from an untrusted source, because a small compressed input
  // can decompress to gigabytes. The default is `Infinity`.
  maxDecompressedSize: 1024 ** 3,
  // Receive the conversion's diagnostics: at `warn`, an option or input that
  // had no effect; at `info`, each decision made on your behalf; and at
  // `debug`, the reasoning behind each decision. Only defined methods are
  // called, so `console` qualifies. Set `logLevel`, which defaults to `none`,
  // to receive any message.
  logger: console,
  logLevel: `info`,
  categorizeFunctions: (entries, context) => {
    const categories = defaultCategorizeFunctions(entries, context)
    return entries.map((entry, index) =>
      // Treat an additional vendor directory as third-party.
      entry.location?.url?.pathname.includes(`/vendor/`)
        ? `third-party`
        : categories[index],
    )
  },
  showEntry: entry =>
    defaultShowEntry(entry) &&
    // Exclude entries from a specific file.
    !entry.location?.url?.pathname.includes(`/path/to/project/src/noisy`),
}
console.log(await profileToMdAsync(await openAsBlob(`example.pprof`), options))

// The same options apply to diffs. `matchEntry` takes effect only here, where
// it controls which entries count as the same across the two sides, and a
// conversion of one profile warns that it was ignored.
console.log(
  await diffProfilesAsync(
    await openAsBlob(`base.pprof`),
    await openAsBlob(`current.pprof`),
    {
      ...options,
      matchEntry: (entry, context) =>
        // Match bundled entries when diffing by name only, ignoring
        // content-hashed filenames.
        entry.location?.url?.pathname.includes(`/bundle.`)
          ? { name: entry.name }
          : defaultMatchEntry(entry, context),
    },
  ),
)
```

## Compressed inputs

The API decompresses an input before converting it, so a profile converts as its
profiler wrote it: a gzipped `.pb.gz` pprof profile, an LZ4 memray capture, or a
profile a user compressed.

The available codecs depend on the runtime:

| Runtime     | Sync API          | Async API                                           |
| ----------- | ----------------- | --------------------------------------------------- |
| Node.js     | gzip, brotli, LZ4 | gzip, brotli, LZ4                                   |
| Other (web) | LZ4               | gzip, LZ4, and brotli where the runtime supports it |

When you pass a format, pass a brotli input as a `Uint8Array`, an array of
chunks, or a `Blob`. A generator or `ReadableStream` of brotli is not
decompressed, so it fails to convert or converts to wrong output.
