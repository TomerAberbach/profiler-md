export type Rgb = readonly [red: number, green: number, blue: number]

export const parseRgb = (hex: string): Rgb => {
  const value = hex.replace(/^#/u, ``)
  return [
    Number.parseInt(value.slice(0, 2), 16),
    Number.parseInt(value.slice(2, 4), 16),
    Number.parseInt(value.slice(4, 6), 16),
  ]
}
