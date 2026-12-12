export const once = (fn: () => void): (() => void) => {
  let hasRun = false
  return () => {
    if (!hasRun) {
      hasRun = true
      fn()
    }
  }
}
