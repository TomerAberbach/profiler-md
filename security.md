# Security

## Reporting a vulnerability

Report a vulnerability
[privately on GitHub](https://github.com/TomerAberbach/profiler-md/security/advisories/new).
Report an ordinary bug in a
[public issue](https://github.com/TomerAberbach/profiler-md/issues/new). Only
the latest release receives security fixes.

## Assets and attackers

Inputs come from CI artifacts, bug reports, coworkers, and production machines,
so an attacker may have written an input, a source map, or the files in the
working directory. The requirements protect:

- The files, credentials, and processes of the user running the CLI
- The terminal that shows the CLI's output
- The process that calls the library
- The Markdown's reader, whether a person or an LLM

## Trust boundaries

profiler-md trusts:

- The caller, whether a person, a program, or an agent, including its arguments,
  options, and callbacks
- The caller's environment variables

profiler-md treats as untrusted:

- Inputs and source maps, including every string in them
- The files in the working directory

An agent that follows an injected instruction is still a trusted caller, so only
the host's permission prompts limit what it runs. A skill in `skills/` must not
pre-approve `profiler-md` commands, because a command can read or overwrite any
file the user can.

## Requirements

Violating a requirement is a vulnerability unless the requirement states
otherwise.

### Files, processes, and network

1. The library and the CLI make no network requests
2. The library accesses no files. The CLI accesses only its own package files
   and the files its caller names. A path the caller names can be a link, but a
   link a glob matches is never followed
3. The library and the CLI execute no code from an input or a source map
4. The library spawns no process. The CLI spawns only a pager, and never one
   found in the working directory unless the environment names its location

### Markdown

5. No string from an input or a source map changes the Markdown's structure, or
   becomes a link, an image, HTML, a mention, or an issue reference in GitHub
   Flavored Markdown
6. Text from an input or a source map in the Markdown contains none of these
   characters:
   - C0 control characters except tabs and line endings, DEL, and C1 control
     characters
   - Line and paragraph separators (U+2028 and U+2029)
   - Bidirectional marks, embeddings, overrides, and isolates (U+061C, U+200E,
     U+200F, U+202A to U+202E, and U+2066 to U+2069)
   - Word joiners, invisible operators, and byte order marks (U+2060 to U+2064
     and U+FEFF)
   - Tag characters (U+E0000 to U+E007F)
   - Supplementary variation selectors (U+E0100 to U+E01EF)

### Diagnostics

7. Untrusted text that the CLI writes to stderr, including the names of files in
   the working directory, starts no new line and contains none of the characters
   in requirement 6. The library's log messages and errors can contain those
   characters

### Time and memory

8. In the library, these are vulnerabilities:
   - Time or memory that grows with a number the input declares, beyond what the
     input's decompressed bytes account for, such as looping over a declared
     record count after the records run out
   - Time or memory exponential in the decompressed size
   - Time or memory without a bound, such as an infinite loop
   - Decompressing past the caller's `maxDecompressedSize`, counting any
     compressed part inside an input

   Other growth with the decompressed size, such as quadratic time, is at most
   an ordinary bug. The same rules apply to a source map. In the CLI alone,
   excessive time and memory are ordinary bugs

### Prototype pollution

9. No input or source map modifies built-in prototypes

### Dependencies

10. A vulnerability in a dependency is a vulnerability in profiler-md when an
    input or a source map can reach the vulnerable code

## Accepted risks

- **Prompt injection.** The Markdown reproduces an input's strings, and an LLM
  can follow them as instructions
- **Sensitive data in the output.** The Markdown reproduces what the input
  records, which can include tokens and personal data. It can also contain the
  working directory. Review it before sharing it
- **Decompression without a limit.** A few hundred compressed bytes can expand
  to hundreds of megabytes. Set `maxDecompressedSize` and limit the process's
  memory when converting untrusted inputs
- **The caller's regexes.** A caller's regex can backtrack catastrophically on
  an input's strings
- **A runtime that loads environment variables from the working directory**,
  such as Bun's `.env` files. The caller's environment is trusted, so those
  variables are too
- **A malicious caller or environment**
