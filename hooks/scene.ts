import { SPRITES as BOOK } from './sprites-book'
import { SPRITES as OWL } from './sprites-owl'

// 兩組圖：owl 為原創；book 的授權見 NOTICE.md。
export const SETS = { owl: OWL, book: BOOK }

export type SetName = keyof typeof SETS
export type State = keyof typeof OWL

export function isSetName(value: unknown): value is SetName {
  return typeof value === 'string' && value in SETS
}

// 一張立繪的 SVG，viewBox 剛好包住圖，由提示框上方的橫條決定顯示大小。
export function spriteSvg(set: SetName, state: State): string {
  const s = SETS[set][state]

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s.w} ${s.h}" shape-rendering="crispEdges">${s.paths}</svg>`
}

// The terminal has no SVG, so the same picture goes there as raw pixels.
// Every subpath in the sprites is one rectangle on whole pixels, written
// `M|m x y h w v h h -w z`, so filling those rectangles redraws it exactly.
export type Pixels = { rgba: string; width: number; height: number }

const PATH = /<path fill="#([0-9a-f]{6})" d="([^"]*)"/g
const COMMAND = /([Mmhvz])\s*(-?\d+(?:\.\d+)?)?(?:[\s,]+(-?\d+(?:\.\d+)?))?/g
const cache = new Map<string, Pixels>()

export type Raw = { data: Uint8Array; width: number; height: number }

const rawCache = new Map<string, Raw>()

export function spritePixels(set: SetName, state: State): Pixels {
  const cacheKey = `${set}/${state}`
  const cached = cache.get(cacheKey)
  if (cached) return cached

  const pixels = encodePixels(spriteRaw(set, state))
  cache.set(cacheKey, pixels)

  return pixels
}

export function encodePixels(raw: Raw): Pixels {
  // The engine's runtime has Uint8Array#toBase64 (ES2025), as the API's own
  // examples use; TypeScript's default lib does not list it yet.
  const encoded = (raw.data as Uint8Array & { toBase64(): string }).toBase64()

  return { rgba: encoded, width: raw.width, height: raw.height }
}

// The sprite's RGBA bytes, shared: copy before changing them.
export function spriteRaw(set: SetName, state: State): Raw {
  const cacheKey = `${set}/${state}`
  const cached = rawCache.get(cacheKey)
  if (cached) return cached

  const s = SETS[set][state]
  const data = new Uint8Array(s.w * s.h * 4)

  for (const [, hex = '000000', d = ''] of s.paths.matchAll(PATH)) {
    const color = Number.parseInt(hex, 16)
    let startX = 0
    let startY = 0
    let x = 0
    let y = 0
    let minX = 0
    let maxX = 0
    let minY = 0
    let maxY = 0

    for (const [, op, a = '0', b = '0'] of d.matchAll(COMMAND)) {
      if (op === 'M' || op === 'm') {
        x = op === 'M' ? Number(a) : startX + Number(a)
        y = op === 'M' ? Number(b) : startY + Number(b)
        startX = minX = maxX = x
        startY = minY = maxY = y
      } else if (op === 'h') {
        x += Number(a)
        minX = Math.min(minX, x)
        maxX = Math.max(maxX, x)
      } else if (op === 'v') {
        y += Number(a)
        minY = Math.min(minY, y)
        maxY = Math.max(maxY, y)
      } else if (op === 'z') {
        fillRect(data, s.w, s.h, minX, minY, maxX, maxY, color)
        x = startX
        y = startY
      }
    }
  }

  const raw = { data, width: s.w, height: s.h }
  rawCache.set(cacheKey, raw)

  return raw
}

function fillRect(
  data: Uint8Array,
  width: number,
  height: number,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  color: number,
): void {
  for (let y = Math.max(0, y0); y < Math.min(height, y1); y += 1) {
    for (let x = Math.max(0, x0); x < Math.min(width, x1); x += 1) {
      const i = (y * width + x) * 4
      data[i] = (color >> 16) & 0xff
      data[i + 1] = (color >> 8) & 0xff
      data[i + 2] = color & 0xff
      data[i + 3] = 0xff
    }
  }
}
