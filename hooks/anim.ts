import { BOOK_ANIMS } from './anim-book'
import { OWL_ANIMS } from './anim-owl'
import type { Box, Eye, Glow, PictureAnim, Rgb, SetAnims, Span, Spot } from './anim-data'
import { encodePixels, spriteRaw } from './scene'
import type { Pixels, Raw, SetName, State } from './scene'

export type { Box, Eye, Glow, PictureAnim, Rgb, SetAnims, Span, Spot }

// Frame animation for the terminal: each frame is the sprite with a few small
// areas repainted (eyelids, a glow), in the sprite's own colors. What each
// picture animates is data, in anim-owl.ts and anim-book.ts; a picture with
// no entry stays still. Coordinates are sprite pixels.

export const TICK_MS = 120

const ANIMS: Record<SetName, SetAnims> = { owl: OWL_ANIMS, book: BOOK_ANIMS }

// The timeline, one entry per tick. The glow is mostly steady with a dip now
// and then; the eyes blink every 40 ticks (4.8 s), spots every 57 (6.8 s),
// at other moments.
const FLICKER = [0, 0, 0, -1, 0, 0, 0, 0, -1, -1, 0, 0, 0, 0, 0, -1, 0, 0, -1, 0, 0, 0]
const BLINK = { every: 40, frames: ['half', 'closed', 'closed', 'half'] as const }
const SPOT_BLINK = { every: 57, at: 23, frames: 3 }

type Lid = 'open' | 'half' | 'closed'
export type Frame = { eye: Lid; isSpotClosed: boolean; isDipped: boolean }

export function animFor(set: SetName, state: State): PictureAnim | undefined {
  return ANIMS[set][state]
}

export function hasFrames(set: SetName, state: State): boolean {
  return animFor(set, state) !== undefined
}

// The frame at a tick, reduced to what this picture animates, so ticks that
// differ only in parts it lacks give the same frame (and send nothing).
export function frameAt(tick: number, anim: PictureAnim): Frame {
  const b = tick % BLINK.every
  const s = (tick + SPOT_BLINK.every - SPOT_BLINK.at) % SPOT_BLINK.every

  return {
    eye: anim.eyes?.length && b < BLINK.frames.length ? (BLINK.frames[b] ?? 'open') : 'open',
    isSpotClosed: Boolean(anim.spots?.length) && s < SPOT_BLINK.frames,
    isDipped: anim.glow !== undefined && FLICKER[tick % FLICKER.length] === -1,
  }
}

const frameCache = new Map<string, Pixels>()

export function framePixels(set: SetName, state: State, frame: Frame): Pixels {
  const key = `${set}/${state}/${frame.eye}/${frame.isSpotClosed}/${frame.isDipped}`
  const cached = frameCache.get(key)
  if (cached) return cached

  const base = spriteRaw(set, state)
  const raw: Raw = { data: base.data.slice(), width: base.width, height: base.height }
  const anim = animFor(set, state)
  if (anim) paintFrame(raw, anim, frame)

  const pixels = encodePixels(raw)
  frameCache.set(key, pixels)

  return pixels
}

export function paintFrame(raw: Raw, anim: PictureAnim, frame: Frame): void {
  if (frame.eye !== 'open') for (const eye of anim.eyes ?? []) paintEye(raw, eye, frame.eye)
  if (frame.isSpotClosed) for (const spot of anim.spots ?? []) paintSpot(raw, spot)
  if (frame.isDipped && anim.glow) dipGlow(raw, anim.glow)
}

function paintEye(raw: Raw, eye: Eye, lid: 'half' | 'closed'): void {
  for (const [y, x0, x1] of eye.spans) {
    if (lid === 'half' && y > eye.halfRow) continue
    for (let x = x0; x <= x1; x += 1) put(raw, x, y, eye.skin)
  }

  if (lid === 'closed') {
    for (const [[y, x0, x1], color] of eye.closed) {
      for (let x = x0; x <= x1; x += 1) put(raw, x, y, color)
    }

    return
  }

  const left = Math.min(...eye.spans.map(([, x0]) => x0)) + 1
  const right = Math.max(...eye.spans.map(([, , x1]) => x1)) - 1
  for (let x = left; x <= right; x += 1) put(raw, x, eye.halfRow, eye.lid)
  for (let x = left + 2; x <= right - 2; x += 1) put(raw, x, eye.halfRow - 1, eye.lidSoft)
}

function paintSpot(raw: Raw, { box: [x0, y0, x1, y1], cover, lid: [ly, lx0, lx1], lidColor }: Spot): void {
  for (let y = y0; y <= y1; y += 1) {
    for (let x = x0; x <= x1; x += 1) {
      if (luma(raw, x, y) < 0x80 || isReddish(raw, x, y)) put(raw, x, y, cover)
    }
  }
  for (let x = lx0; x <= lx1; x += 1) put(raw, x, ly, lidColor)
}

function dipGlow(raw: Raw, { box: [x0, y0, x1, y1], ladder }: Glow): void {
  for (let y = y0; y <= y1; y += 1) {
    for (let x = x0; x <= x1; x += 1) {
      const i = (y * raw.width + x) * 4
      const step = ladder.findIndex(([r, g, b]) => raw.data[i] === r && raw.data[i + 1] === g && raw.data[i + 2] === b)
      const next = ladder[Math.max(0, step - 1)]
      if (step >= 0 && next) put(raw, x, y, next)
    }
  }
}

function put(raw: Raw, x: number, y: number, [r, g, b]: Rgb): void {
  if (x < 0 || y < 0 || x >= raw.width || y >= raw.height) return
  const i = (y * raw.width + x) * 4
  raw.data[i] = r
  raw.data[i + 1] = g
  raw.data[i + 2] = b
  raw.data[i + 3] = 0xff
}

function luma(raw: Raw, x: number, y: number): number {
  const i = (y * raw.width + x) * 4

  return ((raw.data[i] ?? 0) * 3 + (raw.data[i + 1] ?? 0) * 6 + (raw.data[i + 2] ?? 0)) / 10
}

function isReddish(raw: Raw, x: number, y: number): boolean {
  const i = (y * raw.width + x) * 4

  return (raw.data[i] ?? 0) - (raw.data[i + 2] ?? 0) > 0x50
}
