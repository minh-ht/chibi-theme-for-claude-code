import { rows } from './anim-data'
import type { Rgb, SetAnims } from './anim-data'

// The book set's frames (see anim.ts for what each field means). Coordinates
// are sprite pixels, read off each picture. No picture has a pet or a light,
// so only the girl's eyes blink; happy (^ ^) and rest (asleep) stay still.

const IDLE_SKIN: Rgb = [0xfe, 0xe6, 0xdb]
const IDLE_LASH: Rgb = [0x21, 0x0e, 0x0d]
const IDLE_LASH_SOFT: Rgb = [0x5d, 0x2f, 0x26]
const THINK_SKIN: Rgb = [0xfe, 0xe9, 0xdd]
const THINK_LASH: Rgb = [0x21, 0x0e, 0x0d]
const THINK_LASH_SOFT: Rgb = [0x5a, 0x2e, 0x26]
const WORK_SKIN: Rgb = [0xfe, 0xee, 0xe2]
const WORK_LASH: Rgb = [0x24, 0x11, 0x10]
const WORK_LASH_SOFT: Rgb = [0x57, 0x2b, 0x24]
// The error face has a blue gloom over the upper cheeks, so each closed lid
// is blue where the gloom touches it and skin-colored elsewhere.
const ERROR_GLOOM: Rgb = [0xb3, 0xc3, 0xce]
const ERROR_SKIN: Rgb = [0xee, 0xdb, 0xce]
const ERROR_SKIN_LIGHT: Rgb = [0xfe, 0xec, 0xde]
const ERROR_LASH: Rgb = [0x1e, 0x0d, 0x0d]
const ERROR_LASH_SOFT: Rgb = [0x5d, 0x31, 0x29]

export const BOOK_ANIMS: SetAnims = {
  idle: {
    eyes: [
      {
        spans: [
          [44, 43, 48], [45, 39, 50], [46, 38, 51], [47, 38, 51],
          [48, 38, 51], [49, 38, 51], [50, 38, 51], [51, 38, 51], [52, 38, 51],
          [53, 38, 51], [54, 38, 51], [55, 38, 51], [56, 38, 50],
        ],
        skin: IDLE_SKIN,
        closed: [
          [[52, 39, 39], IDLE_LASH], [[52, 50, 50], IDLE_LASH],
          [[53, 40, 49], IDLE_LASH],
          [[54, 42, 47], IDLE_LASH_SOFT],
        ],
        halfRow: 50,
        lid: IDLE_LASH,
        lidSoft: IDLE_LASH_SOFT,
      },
      {
        spans: [
          [43, 71, 75], [44, 68, 78], [45, 67, 79], [46, 67, 80], [47, 67, 81],
          [48, 67, 82], [49, 67, 82], [50, 67, 81], [51, 67, 80], [52, 67, 80],
          [53, 67, 80], [54, 68, 80], [55, 69, 79],
        ],
        skin: IDLE_SKIN,
        closed: [
          [[51, 68, 68], IDLE_LASH], [[51, 80, 80], IDLE_LASH],
          [[52, 69, 79], IDLE_LASH],
          [[53, 71, 77], IDLE_LASH_SOFT],
        ],
        halfRow: 49,
        lid: IDLE_LASH,
        lidSoft: IDLE_LASH_SOFT,
      },
    ],
  },
  thinking: {
    eyes: [
      {
        spans: [
          [50, 36, 44], [51, 34, 47], [52, 34, 46], [53, 33, 46], [54, 33, 46],
          [55, 33, 47], [56, 33, 46], [57, 33, 46], [58, 33, 46], [59, 34, 45],
          [60, 34, 46], [61, 35, 44],
        ],
        skin: THINK_SKIN,
        closed: [
          [[55, 35, 35], THINK_LASH], [[55, 45, 45], THINK_LASH],
          [[56, 36, 44], THINK_LASH],
          [[57, 38, 42], THINK_LASH_SOFT],
        ],
        halfRow: 54,
        lid: THINK_LASH,
        lidSoft: THINK_LASH_SOFT,
      },
      {
        spans: [
          [43, 63, 70], [44, 60, 75], [45, 60, 75], [46, 60, 75], [47, 59, 75],
          [48, 59, 75], [49, 60, 75], [50, 61, 75], [51, 61, 75], [52, 61, 75],
          [53, 61, 74], [54, 62, 74], [55, 63, 74],
        ],
        skin: THINK_SKIN,
        closed: [
          [[50, 61, 61], THINK_LASH], [[50, 74, 74], THINK_LASH],
          [[51, 62, 73], THINK_LASH],
          [[52, 64, 71], THINK_LASH_SOFT],
        ],
        halfRow: 48,
        lid: THINK_LASH,
        lidSoft: THINK_LASH_SOFT,
      },
    ],
  },
  working: {
    eyes: [
      {
        spans: [
          [52, 27, 37], [53, 26, 39], [54, 26, 39], [55, 26, 39], [56, 26, 39],
          [57, 27, 39], [58, 28, 39], [59, 28, 39], [60, 33, 39],
        ],
        skin: WORK_SKIN,
        closed: [
          [[55, 27, 27], WORK_LASH], [[55, 38, 38], WORK_LASH],
          [[56, 28, 37], WORK_LASH],
          [[57, 30, 35], WORK_LASH_SOFT],
        ],
        halfRow: 54,
        lid: WORK_LASH,
        lidSoft: WORK_LASH_SOFT,
      },
      {
        spans: [
          [49, 58, 68], [50, 53, 69], [51, 52, 69], [52, 52, 68], [53, 54, 68],
          [54, 54, 68], [55, 54, 68], [56, 54, 67], [57, 55, 67], [58, 56, 62],
        ],
        skin: WORK_SKIN,
        closed: [
          [[55, 54, 54], WORK_LASH], [[55, 68, 68], WORK_LASH],
          [[56, 55, 67], WORK_LASH],
          [[57, 58, 64], WORK_LASH_SOFT],
        ],
        halfRow: 53,
        lid: WORK_LASH,
        lidSoft: WORK_LASH_SOFT,
      },
    ],
  },
  error: {
    eyes: [
      {
        spans: [
          [44, 39, 46], [45, 37, 46], [46, 35, 47], [47, 33, 46], [48, 34, 47],
          [49, 33, 47], [50, 33, 47], [51, 33, 47], [52, 33, 47], [53, 32, 47],
          [54, 33, 48], [55, 33, 48], [56, 34, 47], [57, 35, 46], [58, 36, 45],
          [59, 36, 43],
        ],
        skin: ERROR_GLOOM,
        closed: [
          [[44, 39, 46], ERROR_SKIN_LIGHT], [[45, 37, 46], ERROR_SKIN_LIGHT],
          [[56, 34, 47], ERROR_SKIN], [[57, 35, 46], ERROR_SKIN],
          [[58, 36, 45], ERROR_SKIN], [[59, 36, 43], ERROR_SKIN],
          [[52, 34, 34], ERROR_LASH], [[52, 46, 46], ERROR_LASH],
          [[53, 35, 45], ERROR_LASH],
          [[54, 37, 43], ERROR_LASH_SOFT],
        ],
        halfRow: 50,
        lid: ERROR_LASH,
        lidSoft: ERROR_LASH_SOFT,
      },
      {
        spans: [
          [40, 65, 75], [41, 62, 77], [42, 61, 78], [43, 60, 78], [44, 61, 78],
          [45, 63, 79], [46, 62, 79], [47, 62, 78], [48, 62, 78], [49, 62, 78],
          [50, 62, 77], [51, 63, 77], [52, 63, 77], [53, 64, 77], [54, 65, 73],
        ],
        skin: ERROR_SKIN_LIGHT,
        closed: [
          ...rows(46, 50, 62, 78).map((span) => [span, ERROR_GLOOM] as const),
          ...rows(51, 53, 63, 77).map((span) => [span, ERROR_GLOOM] as const),
          [[54, 65, 73], ERROR_GLOOM],
          [[48, 63, 63], ERROR_LASH], [[48, 77, 77], ERROR_LASH],
          [[49, 64, 76], ERROR_LASH],
          [[50, 66, 74], ERROR_LASH_SOFT],
        ],
        halfRow: 46,
        lid: ERROR_LASH,
        lidSoft: ERROR_LASH_SOFT,
      },
    ],
  },
}
