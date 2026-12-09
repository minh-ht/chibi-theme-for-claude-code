import { rows } from './anim-data'
import type { Rgb, SetAnims } from './anim-data'

// The owl set's frames (see anim.ts for what each field means). Coordinates
// are sprite pixels, read off each picture.

const SKIN: Rgb = [0xf4, 0xe8, 0xd2]
const LASH: Rgb = [0x31, 0x14, 0x10]
const LASH_SOFT: Rgb = [0x41, 0x29, 0x22]
const OWL_FACE: Rgb = [0xe0, 0xcc, 0xb5]
const OWL_LID: Rgb = [0x6d, 0x4e, 0x3d]
const LANTERN_GLOW: readonly Rgb[] = [
  [0xe3, 0x75, 0x4b],
  [0xf7, 0x89, 0x59],
  [0xe6, 0xb4, 0x8a],
  [0xf2, 0xd2, 0xb3],
]

const THINK_SKIN: Rgb = [0xf7, 0xe6, 0xd9]
const THINK_LASH: Rgb = [0x38, 0x17, 0x11]
const THINK_LASH_SOFT: Rgb = [0x46, 0x2b, 0x24]
const THINK_OWL_FACE: Rgb = [0xe2, 0xce, 0xb7]
const THINK_OWL_LID: Rgb = [0x61, 0x52, 0x49]
const THINK_GLOW: readonly Rgb[] = [
  [0xc6, 0x65, 0x45],
  [0xf7, 0x87, 0x59],
  [0xe6, 0xb4, 0x8c],
  [0xf4, 0xd6, 0xb6],
]

const WORK_SKIN: Rgb = [0xf5, 0xe6, 0xd3]
const WORK_LASH: Rgb = [0x3b, 0x26, 0x20]
const WORK_LASH_SOFT: Rgb = [0x5f, 0x32, 0x24]
const WORK_GLOW: readonly Rgb[] = [
  [0xb6, 0x60, 0x46],
  [0xf4, 0x84, 0x56],
  [0xe1, 0x98, 0x72],
  [0xef, 0xc0, 0x96],
  [0xf5, 0xdb, 0xc3],
]

const HAPPY_GLOW: readonly Rgb[] = [
  [0xc7, 0x6f, 0x4a],
  [0xf2, 0x91, 0x5e],
  [0xe1, 0xba, 0x8e],
  [0xf0, 0xd4, 0xb3],
]

// Shocked eyes sit in the face's blue shading, so the lid is that blue.
const ERROR_SKIN: Rgb = [0xa9, 0xbd, 0xc4]
const ERROR_LASH: Rgb = [0x33, 0x27, 0x21]
const ERROR_LASH_SOFT: Rgb = [0x4c, 0x37, 0x2b]
const ERROR_OWL_FACE: Rgb = [0xe4, 0xd1, 0xae]
const ERROR_OWL_LID: Rgb = [0x5a, 0x4e, 0x42]
const ERROR_GLOW: readonly Rgb[] = [
  [0xbe, 0x6b, 0x47],
  [0xf3, 0x8e, 0x5b],
  [0xe5, 0xbd, 0x91],
  [0xe4, 0xd1, 0xae],
  [0xf0, 0xea, 0xce],
]

const REST_GLOW: readonly Rgb[] = [
  [0xd1, 0x75, 0x4d],
  [0xf1, 0x8c, 0x58],
  [0xde, 0xb4, 0x89],
  [0xed, 0xcf, 0xad],
  [0xf1, 0xdf, 0xc3],
]

export const OWL_ANIMS: SetAnims = {
  idle: {
    eyes: [
      {
        spans: [[46, 47, 53], [47, 45, 55], [48, 43, 55], ...rows(49, 59, 42, 56)],
        skin: SKIN,
        closed: [
          [[53, 44, 44], LASH], [[53, 55, 55], LASH],
          [[54, 45, 54], LASH],
          [[55, 47, 52], LASH_SOFT],
        ],
        halfRow: 51,
        lid: LASH,
        lidSoft: LASH_SOFT,
      },
      {
        spans: [[46, 75, 82], [47, 74, 85], [48, 73, 86], ...rows(49, 59, 73, 88)],
        skin: SKIN,
        closed: [
          [[53, 74, 74], LASH], [[53, 87, 87], LASH],
          [[54, 75, 86], LASH],
          [[55, 77, 84], LASH_SOFT],
        ],
        halfRow: 51,
        lid: LASH,
        lidSoft: LASH_SOFT,
      },
    ],
    spots: [
      { box: [12, 54, 20, 59], cover: OWL_FACE, lid: [56, 14, 18], lidColor: OWL_LID },
      { box: [22, 52, 28, 56], cover: OWL_FACE, lid: [55, 23, 27], lidColor: OWL_LID },
    ],
    glow: { box: [12, 150, 26, 166], ladder: LANTERN_GLOW },
  },
  thinking: {
    eyes: [
      {
        spans: [
          [55, 45, 51], [56, 44, 53], [57, 43, 53], [58, 42, 53], [59, 42, 53], [60, 41, 54],
          [61, 40, 55], [62, 40, 55], [63, 39, 55], [64, 38, 55], [65, 39, 54], [66, 40, 53],
        ],
        skin: THINK_SKIN,
        closed: [
          [[60, 41, 41], THINK_LASH], [[60, 54, 54], THINK_LASH],
          [[61, 42, 53], THINK_LASH],
          [[62, 44, 51], THINK_LASH_SOFT],
        ],
        halfRow: 60,
        lid: THINK_LASH,
        lidSoft: THINK_LASH_SOFT,
      },
      {
        spans: [[48, 73, 82], [49, 72, 83], ...rows(50, 51, 70, 86), ...rows(52, 57, 69, 86), [58, 70, 85], [59, 72, 84]],
        skin: THINK_SKIN,
        closed: [
          [[53, 70, 70], THINK_LASH], [[53, 85, 85], THINK_LASH],
          [[54, 71, 84], THINK_LASH],
          [[55, 73, 82], THINK_LASH_SOFT],
        ],
        halfRow: 53,
        lid: THINK_LASH,
        lidSoft: THINK_LASH_SOFT,
      },
    ],
    spots: [
      { box: [16, 66, 21, 71], cover: THINK_OWL_FACE, lid: [69, 16, 20], lidColor: THINK_OWL_LID },
      { box: [8, 72, 13, 78], cover: THINK_OWL_FACE, lid: [75, 9, 12], lidColor: THINK_OWL_LID },
    ],
    glow: { box: [100, 157, 115, 173], ladder: THINK_GLOW },
  },
  working: {
    eyes: [
      {
        spans: [[57, 44, 55], [58, 43, 57], [59, 44, 57], [60, 45, 57], ...rows(61, 64, 46, 57), [65, 47, 57]],
        skin: WORK_SKIN,
        closed: [
          [[61, 46, 46], WORK_LASH], [[61, 57, 57], WORK_LASH],
          [[62, 47, 56], WORK_LASH],
          [[63, 49, 54], WORK_LASH_SOFT],
        ],
        halfRow: 60,
        lid: WORK_LASH,
        lidSoft: WORK_LASH_SOFT,
      },
      {
        spans: [
          [53, 77, 90], [54, 73, 90], [55, 71, 90], [56, 71, 89], [57, 73, 88], [58, 73, 88],
          ...rows(59, 61, 74, 84), [62, 75, 83], [63, 76, 82],
        ],
        skin: WORK_SKIN,
        closed: [
          [[57, 73, 73], WORK_LASH], [[57, 86, 86], WORK_LASH],
          [[58, 74, 85], WORK_LASH],
          [[59, 76, 83], WORK_LASH_SOFT],
        ],
        halfRow: 57,
        lid: WORK_LASH,
        lidSoft: WORK_LASH_SOFT,
      },
    ],
    glow: { box: [7, 160, 20, 175], ladder: WORK_GLOW },
  },
  happy: {
    glow: { box: [8, 145, 20, 161], ladder: HAPPY_GLOW },
  },
  error: {
    eyes: [
      {
        spans: [
          [49, 67, 74], [50, 65, 75], [51, 64, 77], [52, 63, 77], ...rows(53, 54, 63, 76),
          ...rows(55, 60, 63, 77), [61, 64, 77], [62, 65, 76], [63, 66, 72], [64, 67, 69],
        ],
        skin: ERROR_SKIN,
        closed: [
          [[56, 64, 64], ERROR_LASH], [[56, 76, 76], ERROR_LASH],
          [[57, 65, 75], ERROR_LASH],
          [[58, 67, 73], ERROR_LASH_SOFT],
        ],
        halfRow: 55,
        lid: ERROR_LASH,
        lidSoft: ERROR_LASH_SOFT,
      },
      {
        spans: [
          [42, 96, 103], [43, 94, 105], [44, 93, 106], ...rows(45, 47, 92, 108),
          ...rows(48, 53, 93, 108), [54, 94, 108], [55, 94, 107], [56, 95, 107], [57, 96, 106],
        ],
        skin: ERROR_SKIN,
        closed: [
          [[50, 93, 93], ERROR_LASH], [[50, 108, 108], ERROR_LASH],
          [[51, 94, 107], ERROR_LASH],
          [[52, 96, 105], ERROR_LASH_SOFT],
        ],
        halfRow: 48,
        lid: ERROR_LASH,
        lidSoft: ERROR_LASH_SOFT,
      },
    ],
    spots: [
      { box: [30, 51, 35, 56], cover: ERROR_OWL_FACE, lid: [54, 30, 35], lidColor: ERROR_OWL_LID },
      { box: [20, 55, 25, 60], cover: ERROR_OWL_FACE, lid: [58, 20, 25], lidColor: ERROR_OWL_LID },
    ],
    glow: { box: [143, 102, 161, 123], ladder: ERROR_GLOW },
  },
  rest: {
    glow: { box: [7, 141, 21, 157], ladder: REST_GLOW },
  },
}
