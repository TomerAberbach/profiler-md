/**
 * Write every rule here to match its data in an input of any format, so a new
 * format's inputs are checked without a rule for it.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { isMainThread, parentPort, Worker } from 'node:worker_threads'
import { lintSource } from '@secretlint/core'
import { presetRecommend } from '@secretlint/core/builtin'
import { parseCookie, parseSetCookie } from 'cookie'
import { Address4, Address6 } from 'ip-address'
import { decompress } from '../src/formats/compression.ts'
import { EXAMPLE_INPUT_DIRECTORY } from './helpers/example-inputs.ts'
import { runOnWorkers } from './helpers/worker-pool.ts'

/** A rule's matches in an input, in a form a worker thread can send. */
type Finding = {
  name: string
  description: string
  values: Map<string, number>
}

type Rule = {
  name: string
  /** Why a match is sensitive. */
  description: string
  /** Every match in the text, as the value to report. */
  matches: (text: string) => Iterable<string> | Promise<Iterable<string>>
  /** The count of distinct matches at which the rule fails, one by default. */
  threshold?: number
}

/** Returns whether every input passed. */
const checkInputs = async (): Promise<boolean> => {
  const paths =
    process.argv.length > 2 ? process.argv.slice(2) : committedInputs()
  const failed = await reportFindings(paths)
  if (failed > 0) {
    console.error(
      `\n${failed} of ${paths.length} inputs contain sensitive data about the generating machine. Regenerate them without it (see docs/languages/ for the profiler's flags), or redact it.`,
    )
    return false
  }

  console.log(
    `${paths.length} inputs contain no sensitive data about the generating machine`,
  )
  return true
}

/** Returns how many inputs have findings. */
const reportFindings = async (paths: string[]): Promise<number> => {
  let failed = 0
  await runOnWorkers<string, Finding[]>({
    createWorker: () => new Worker(new URL(import.meta.url)),
    // Largest first, so no worker starts a large input as the others finish.
    tasks: paths.toSorted(
      (path1, path2) => statSync(path2).size - statSync(path1).size,
    ),
    onResult: (findings, path) => {
      if (findings.length > 0) {
        failed++
        report(path, findings)
      }
      return true
    },
  })
  return failed
}

const postFindings = async (path: string): Promise<void> => {
  parentPort!.postMessage(await checkInput(path))
}

const checkInput = async (path: string): Promise<Finding[]> => {
  // Strips what the pipeline strips, so the check reads what the parsers read.
  const bytes = decompress(new Uint8Array(readFileSync(path)))
  const text = [textOf(bytes), ...embeddedTexts(bytes)].join(`\n`)
  const findings: Finding[] = []
  const opaque = opaqueFinding(bytes)
  if (opaque) {
    findings.push(opaque)
  }
  for (const rule of RULES) {
    const finding = await ruleFinding(rule, text)
    if (finding) {
      findings.push(finding)
    }
  }
  return findings
}

/**
 * The texts of the compressed streams and the base64 bodies the bytes embed, and
 * of those they embed in turn. The rules match only the bytes' own printable
 * runs, which hide both.
 */
const embeddedTexts = (bytes: Uint8Array): string[] => {
  const buffer = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  if (!EMBEDDED_TEXT_MARKERS.some(marker => buffer.includes(marker))) {
    return []
  }
  const text = new TextDecoder().decode(bytes)
  return [
    ...[...text.matchAll(JSON_BYTE_STRING)].map(([literal]) =>
      jsonByteStringBytes(literal),
    ),
    ...[...text.matchAll(BASE64_GZIP)].map(([encoded]) =>
      Buffer.from(encoded, `base64`),
    ),
    ...[...text.matchAll(BASE64_BODY)].map(({ groups }) =>
      Buffer.from((groups!.before ?? groups!.after)!, `base64`),
    ),
  ].flatMap(stream => (stream ? streamTexts(stream) : []))
}

/**
 * The text of a stream, compressed or not, and the texts it embeds, or nothing
 * when the stream fails to decompress, because the rules can read no text of
 * a truncated or lossily stored body.
 */
const streamTexts = (stream: Uint8Array): string[] => {
  let bytes
  try {
    bytes = decompress(stream)
  } catch {
    return []
  }
  return [textOf(bytes), ...embeddedTexts(bytes)]
}

/**
 * Text that every {@link JSON_BYTE_STRING}, {@link BASE64_GZIP}, or
 * {@link BASE64_BODY} match contains, to find in the bytes before decoding them.
 */
const EMBEDDED_TEXT_MARKERS = [
  String.raw`\u001`,
  String.raw`\u0004\"M`,
  `H4sI`,
  `"base64"`,
]

/**
 * A JSON string whose first escaped bytes are a gzip or LZ4 magic: a binary
 * body stored as one character per byte (e.g. a HAR request's `postData`).
 */
const JSON_BYTE_STRING =
  /"(?:\\u001[Ff](?:\u{8B}|\\u008[Bb])|\\u0004\\"M\\u0018)(?:[^"\\]|\\.)*"/gu

/**
 * The bytes a JSON string stores one per character, or `undefined` for a
 * match that is no valid JSON string or holds a character past a byte.
 */
const jsonByteStringBytes = (literal: string): Uint8Array | undefined => {
  let decoded: string
  try {
    decoded = JSON.parse(literal) as string
  } catch {
    return undefined
  }
  const bytes = new Uint8Array(decoded.length)
  for (let i = 0; i < decoded.length; i++) {
    const code = decoded.codePointAt(i)!
    if (code > 0xff) {
      return undefined
    }
    bytes[i] = code
  }
  return bytes
}

/** Base64 or base64url text that decodes to a gzip magic. */
const BASE64_GZIP = /(?<![\w+/-])H4sI[\w+/-]+={0,2}/gu

/** A HAR body that the writer encoded, with its encoding on either side. */
const BASE64_BODY =
  /"text"\s*:\s*"(?<before>[\w+/-]+={0,2})"\s*,\s*"encoding"\s*:\s*"base64"|"encoding"\s*:\s*"base64"\s*,\s*"text"\s*:\s*"(?<after>[\w+/-]+={0,2})"/gu

const opaqueFinding = (bytes: Uint8Array): Finding | undefined => {
  const entropy = bytes.length >= MIN_ENTROPY_BYTES ? entropyOf(bytes) : 0
  if (entropy <= MAX_ENTROPY) {
    return undefined
  }
  return {
    name: `opaque`,
    description: `bytes that read as compressed or encrypted, which no rule can match. A compression the pipeline does not strip?`,
    values: new Map([[`${entropy.toFixed(2)} bits per byte`, 1]]),
  }
}

/**
 * Inputs shorter than this skip the entropy check, because a few hundred bytes
 * of anything measure as noise.
 */
const MIN_ENTROPY_BYTES = 4096

/**
 * The byte entropy, in bits per byte, above which an input counts as compressed
 * or encrypted. Compressed bytes measure 7.9 and above. The committed inputs,
 * decompressed as the pipeline decompresses them, measure at most 6.9, with the
 * binary formats (perf.data, memray) well below the text ones.
 */
const MAX_ENTROPY = 7.5

/** The Shannon entropy of the bytes' values, in bits per byte. */
const entropyOf = (bytes: Uint8Array): number => {
  const counts = new Float64Array(256)
  const length = Math.min(bytes.length, ENTROPY_SAMPLE_BYTES)
  for (let i = 0; i < length; i++) {
    const byte = bytes[i]!
    counts[byte] = counts[byte]! + 1
  }
  let entropy = 0
  for (const count of counts) {
    if (count > 0) {
      const probability = count / length
      entropy -= probability * Math.log2(probability)
    }
  }
  return entropy
}

const ENTROPY_SAMPLE_BYTES = 8 * 1024 * 1024

const ruleFinding = async (
  rule: Rule,
  text: string,
): Promise<Finding | undefined> => {
  const values = new Map<string, number>()
  for (const value of await rule.matches(text)) {
    if (ALLOWED_VALUES.has(value)) {
      continue
    }
    values.set(value, (values.get(value) ?? 0) + 1)
  }
  return values.size > 0 && values.size >= (rule.threshold ?? 1)
    ? { name: rule.name, description: rule.description, values }
    : undefined
}

/**
 * The credentials secretlint's recommended rules recognize: cloud provider
 * keys, source host and package registry tokens, private keys, and basic
 * authentication in URLs.
 */
const credentialMatches = async (text: string): Promise<string[]> => {
  const { messages } = await lintSource({
    source: {
      filePath: `input.txt`,
      ext: `.txt`,
      content: text,
      contentType: `text`,
    },
    options: {
      noPhysicFilePath: true,
      config: {
        rules: [
          {
            id: `@secretlint/secretlint-rule-preset-recommend`,
            rule: presetRecommend,
            rules: [],
          },
        ],
      },
    },
  })
  return messages.map(
    ({ ruleId, range: [start, end] }) =>
      `${text.slice(start, end)} (${ruleId.replace(`@secretlint/secretlint-rule-`, ``)})`,
  )
}

const headerMatches = (text: string): string[] => {
  const values: string[] = []
  // A HAR header (`"name":"Cookie","value":"…"`) or a raw header line.
  const regex =
    /"name"\s*:\s*"(?<harName>[A-Za-z-]+)"\s*,\s*"value"\s*:\s*"(?<harValue>(?:[^"\\]|\\.)*)"|^(?<rawName>[A-Za-z-]+):[ \t]*(?<rawValue>\S.*)$/gmu
  for (const match of text.matchAll(regex)) {
    const groups = match.groups!
    const name = (groups.harName ?? groups.rawName)!.toLowerCase()
    const value = (groups.harValue ?? groups.rawValue)!
    const isRedacted = CLIENT_HEADERS.get(name)
    if (isRedacted && !isRedacted(value)) {
      values.push(`${name}: ${value}`)
    }
  }
  return values
}

/**
 * Header names whose values identify the client, each with the check that its
 * value has been redacted.
 */
const CLIENT_HEADERS = new Map<string, (value: string) => boolean>([
  [
    `cookie`,
    value =>
      Object.values(parseCookie(value)).every(cookie => cookie === REDACTED),
  ],
  [`set-cookie`, value => parseSetCookie(value).value === REDACTED],
  [`authorization`, value => value === REDACTED],
  [`proxy-authorization`, value => value === REDACTED],
  [`x-client-ip`, value => value === REDACTED],
  [`x-forwarded-for`, value => value === REDACTED],
  [`x-real-ip`, value => value === REDACTED],
  [`forwarded`, value => value === REDACTED],
])

/** What a hand-redacted input replaces a sensitive header part with. */
const REDACTED = `redacted`

const regexMatches =
  (regex: RegExp) =>
  (text: string): string[] =>
    [...text.matchAll(regex)].map(match => match[0])

const environmentMatches = (text: string): string[] =>
  SESSION_ENVIRONMENT.filter(name =>
    new RegExp(`(?<![A-Za-z0-9_])${name}(?![A-Za-z0-9_])`, `u`).test(text),
  )

/**
 * Environment variable names an interactive session sets and a build shell
 * leaves unset. Several in one input mean the profiler dumped the environment
 * of a workload run outside `generate-inputs`, whose shell drops the host's
 * environment. `HOME`, `USER`, `SHELL`, and `TMPDIR` are absent because the
 * shell keeps or sets them itself.
 */
const SESSION_ENVIRONMENT = [
  `LOGNAME`,
  `OLDPWD`,
  `SSH_AUTH_SOCK`,
  `GNUPGHOME`,
  `TERM_PROGRAM`,
  `TERM_PROGRAM_VERSION`,
  `TERM_SESSION_ID`,
  `COLORTERM`,
  `EDITOR`,
  `VISUAL`,
  `PAGER`,
  `GIT_ASKPASS`,
  `VSCODE_GIT_IPC_HANDLE`,
  `__CF_USER_TEXT_ENCODING`,
  `__CFBundleIdentifier`,
  `XPC_SERVICE_NAME`,
  `XPC_FLAGS`,
]

const RULES: readonly Rule[] = [
  {
    name: `credential`,
    description: `a credential in a known token format`,
    matches: credentialMatches,
  },
  {
    name: `email`,
    description: `an email address`,
    // Symbol names contain `@` too (`caseInfo@574.Invoke`), so a domain's labels
    // must start with a letter and end in a top-level domain people have
    // addresses at. The pattern starts at the `@`, with the local part in a
    // lookbehind, so the engine skips to each `@` instead of trying every
    // word in the text.
    matches: text =>
      [
        ...text.matchAll(
          /@(?<=(?<![\w.+-])(?<local>[A-Z0-9][\w.%+-]*)@)[A-Z][\w.-]*\.(?:com|org|net|edu|gov|mil|io|dev|app|me|co|us|uk|ca|au|de|fr|ch|nl|se|no|fi|dk|ie|at|be|it|es|pl|cz|pt|il|in|jp|kr|cn|tw|hk|sg|nz|za|br|mx|ar|cl|ru|ai|info|email|xyz)(?![\w.-])/giu,
        ),
      ].map(match => `${match.groups!.local}${match[0]}`),
  },
  {
    name: `ipv4`,
    description: `a public IPv4 address`,
    // The pattern starts at the first dot, with the octet before it in a
    // lookbehind, so the engine skips to each dot instead of trying every
    // digit in the text.
    matches: text =>
      [
        ...text.matchAll(
          /\.(?<=(?<![\w.@+-])(?<head>\d{1,3})\.)\d{1,3}\.\d{1,3}\.\d{1,3}(?![\w.@+-])/gu,
        ),
      ]
        .map(match => `${match.groups!.head}${match[0]}`)
        .filter(isPublicIpv4),
  },
  {
    name: `ipv6`,
    description: `a public IPv6 address`,
    // An address has a colon within the first five characters and another
    // within the five after it. The pattern starts at the first, with the
    // group before it in a lookbehind, so the engine skips to each colon
    // instead of trying every hex word in the text.
    matches: text =>
      [
        ...text.matchAll(
          /:(?<=(?<![\w:])(?<head>[\dA-Fa-f]{0,4}):)(?=[\dA-Fa-f]{0,4}:)[\dA-Fa-f:]+(?![\w:])/gu,
        ),
      ]
        .map(match => `${match.groups!.head}${match[0]}`)
        .filter(
          candidate =>
            candidate.length >= 6 &&
            candidate.length <= 45 &&
            isPublicIpv6(candidate),
        ),
  },
  {
    name: `client header`,
    description: `a cookie, authorization, or client address header`,
    matches: headerMatches,
  },
  {
    name: `private path`,
    description: `a path inside a home directory's credentials or personal state`,
    // Package depots are dot directories too (`.julia`, `.node_modules`,
    // `.cache`), so only the directories that contain credentials or personal
    // state count.
    matches: regexMatches(
      /\/(?:Users|home)\/[^/\s"]+\/(?:\.(?:ssh|gnupg|aws|azure|gcloud|kube|docker|config|netrc|npmrc|pypirc|gitconfig|git-credentials|bash_history|zsh_history|local\/share)\b[^\s"]*|Library\/(?:Application Support|Keychains|Cookies|Mail|Messages|Safari|Preferences)[^\s"]*)/gu,
    ),
  },
  {
    name: `environment`,
    description: `the generating session's environment variables`,
    matches: environmentMatches,
    threshold: 4,
  },
  {
    name: `command line`,
    description: `the generating process's arguments`,
    // A JSON array under an argument-list key, as a tracer writes its own
    // process's arguments (Node's `node.environment` trace events).
    matches: regexMatches(/"(?:exec_args|execArgv|argv)"\s*:\s*\[[^\]]*\]/gu),
  },
  {
    name: `process list`,
    description: `applications running on the generating machine`,
    matches: regexMatches(
      /\/Applications\/[^/\s"]+\.app\b|\/[^/\s"]+\.app\/Contents\/MacOS\//gu,
    ),
    threshold: 3,
  },
]

/**
 * A version has the same shape as an address, so an address requires an octet
 * past 31. No host has an address ending in three zeros, but a browser's user
 * agent states only its major version that way (`Chrome/160.0.0.0`).
 */
const isPublicIpv4 = (candidate: string): boolean =>
  Address4.isValid(candidate) &&
  !candidate.endsWith(`.0.0.0`) &&
  candidate.split(`.`).some(octet => Number(octet) >= 32) &&
  !isObjectIdentifier(candidate) &&
  new Address4(candidate).isGlobal()

/**
 * Whether four dotted numbers are an object identifier (e.g. `2.5.29.32`)
 * rather than an address: one under a known arc. A binary byte before the
 * identifier can read as a digit (`82.5.29.19`), so the check also looks for
 * the arc after each of the root's leading digits. The X.660 shape alone, a
 * root arc of at most 2 followed by an arc of at most 39, proves nothing,
 * because a public address such as `1.32.5.7` has it too.
 */
const isObjectIdentifier = (candidate: string): boolean => {
  const rootLength = candidate.indexOf(`.`)
  for (let start = 0; start < rootLength; start++) {
    const suffix = candidate.slice(start)
    if (OBJECT_IDENTIFIER_ARCS.some(arc => suffix.startsWith(arc))) {
      return true
    }
  }
  return false
}

/**
 * The object identifier arcs under which the identifiers a heap or a binary
 * contains fall: X.500 attributes and certificate extensions, RSA and US
 * standards, the internet, OIW, Kerberos, and the Edwards curve algorithms.
 */
const OBJECT_IDENTIFIER_ARCS = [
  `0.9.2342.`,
  `1.2.840.`,
  `1.3.6.1.`,
  `1.3.14.`,
  `1.3.101.`,
  `2.5.4.`,
  `2.5.29.`,
  `2.16.840.`,
]

/**
 * The parser rejects timestamps and MAC addresses, and the type check excludes
 * loopback, link-local, unique-local, multicast, and the unspecified address.
 * A qualified name spelled in hex letters (`face::feed`) parses as an address
 * too, so a candidate requires a digit and at least three colons.
 */
const isPublicIpv6 = (candidate: string): boolean =>
  /\d/u.test(candidate) &&
  candidate.split(`:`).length > 3 &&
  Address6.isValid(candidate) &&
  new Address6(candidate).getType() === `Global unicast`

/**
 * The text the rules match: the printable ASCII runs of the bytes, and those of
 * the UTF-16LE strings a binary format stores among other bytes.
 */
const textOf = (bytes: Uint8Array): string =>
  `${printableRuns(bytes)}\n${utf16Runs(bytes)}`

/** The printable ASCII runs of the bytes, joined by newlines. */
const printableRuns = (bytes: Uint8Array): string => {
  // Each newline takes the place of a byte that ended a run, so the joined
  // runs fit in the input's length.
  const joined = Buffer.allocUnsafe(bytes.length)
  // The length of the kept runs, and where the current run starts in
  // `joined`. A run shorter than the minimum is dropped by rewinding to it.
  let length = 0
  let runStart = -1
  // Iterating a large typed array with `for...of` runs about 2.5 times slower.
  // eslint-disable-next-line @typescript-eslint/prefer-for-of
  for (let i = 0; i < bytes.length; i++) {
    const byte = bytes[i]!
    if ((byte >= 0x20 && byte < 0x7f) || byte === 0x09) {
      if (runStart < 0) {
        if (length > 0) {
          joined[length++] = 0x0a
        }
        runStart = length
      }
      joined[length++] = byte
    } else if (runStart >= 0) {
      if (length - runStart < MIN_RUN_LENGTH) {
        length = runStart > 0 ? runStart - 1 : 0
      }
      runStart = -1
    }
  }
  if (runStart >= 0 && length - runStart < MIN_RUN_LENGTH) {
    length = runStart > 0 ? runStart - 1 : 0
  }
  return joined.toString(`latin1`, 0, length)
}

const MIN_RUN_LENGTH = 6

/** The printable ASCII runs of the bytes' UTF-16LE text, joined by newlines. */
const utf16Runs = (bytes: Uint8Array): string =>
  Array.from(
    Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength)
      .toString(`latin1`)
      .matchAll(UTF16_RUN),
    ([run]) => run.replaceAll(`\0`, ``),
  ).join(`\n`)

const UTF16_RUN = new RegExp(
  String.raw`(?:[\t\x20-\x7e]\0){${MIN_RUN_LENGTH},}`,
  `gu`,
)

/** Values that match a rule and are public. */
const ALLOWED_VALUES: ReadonlySet<string> = new Set([
  // A tweet in simdjson's twitter.json sample the heap snapshot workloads parse,
  // read with the `n` of the escaped newline before it
  `nonestep.revival@gmail.com`,

  // A license notice in Node's `lib/internal/util/inspect.js`, whose source a V8
  // log contains
  `sindresorhus@gmail.com`,

  // The IDs of add-ons Firefox ships with and every profile lists
  `addons-search-detection@mozilla.com`,
  `default-theme@mozilla.org`,
  `formautofill@mozilla.org`,
  `ipp-activator@mozilla.com`,
  `newtab@mozilla.org`,
  `pictureinpicture@mozilla.org`,
  `webcompat@mozilla.org`,
])

const committedInputs = (): string[] =>
  readdirSync(EXAMPLE_INPUT_DIRECTORY)
    .map(name => join(EXAMPLE_INPUT_DIRECTORY, name))
    .filter(path => statSync(path).isFile())
    .sort()

const report = (path: string, findings: Finding[]): void => {
  console.error(`${relative(process.cwd(), path)}:`)
  for (const { name, description, values } of findings) {
    const shown = [...values].slice(0, 8)
    console.error(`  ${name}: ${description}`)
    for (const [value, count] of shown) {
      const display = value.length > 120 ? `${value.slice(0, 117)}...` : value
      console.error(`    ${display}${count > 1 ? ` (x${count})` : ``}`)
    }
    if (values.size > shown.length) {
      console.error(`    ... and ${values.size - shown.length} more`)
    }
  }
}

if (isMainThread) {
  if (!(await checkInputs())) {
    process.exitCode = 1
  }
} else {
  parentPort!.on(`message`, (path: string) => {
    void postFindings(path)
  })
}
