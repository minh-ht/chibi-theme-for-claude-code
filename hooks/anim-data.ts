import type { State } from './scene'

// The shapes of the animation data (see anim.ts), kept apart from it so the
// data files and the engine don't import each other.

export type Rgb = readonly [number, number, number]
// One row of pixels: y, then the first and last x, inclusive.
export type Span = readonly [y: number, x0: number, x1: number]
export type Box = readonly [x0: number, y0: number, x1: number, y1: number]

// A character's eye that blinks.
export type Eye = {
  // Every row the open eye covers, lashes to lower lid. Rows at the top may
  // follow the lash line, so hair over the eye stays untouched.
  spans: readonly Span[]
  // The color the lid is painted in where the eye was.
  skin: Rgb
  // The closed eye: lines drawn over the skin, such as a lash line (‿).
  closed: readonly (readonly [Span, Rgb])[]
  // The half-closed eye: rows down to `halfRow` become skin, with `lid` drawn
  // across at halfRow and `lidSoft` one row above it, a little narrower.
  halfRow: number
  lid: Rgb
  lidSoft: Rgb
}

// A small eye (such as a pet's) that blinks on its own: inside `box`, dark or
// reddish pixels become `cover`, then `lid` is drawn in `lidColor`.
export type Spot = { box: Box; cover: Rgb; lid: Span; lidColor: Rgb }

// A glow that dips: inside `box`, each pixel whose color is in `ladder`
// (darkest to lightest) moves one step darker on a dip.
export type Glow = { box: Box; ladder: readonly Rgb[] }

export type PictureAnim = { eyes?: readonly Eye[]; spots?: readonly Spot[]; glow?: Glow }
export type SetAnims = Partial<Record<State, PictureAnim>>

export function rows(y0: number, y1: number, x0: number, x1: number): Span[] {
  return Array.from({ length: y1 - y0 + 1 }, (_, i) => [y0 + i, x0, x1] as const)
}
