import { argv, exit, kill, pid } from 'node:process'
import { typeCheckProject } from './tsc-workload.mjs'

const projectDir = argv[2]
if (!projectDir) {
  console.error(`usage: tsc-killed-run.mjs <project-dir>`)
  exit(2)
}

// Node first writes its trace once its buffer is full, after over three passes.
for (let i = 0; i < 5; i++) {
  typeCheckProject(projectDir)
}

kill(pid, `SIGKILL`)
