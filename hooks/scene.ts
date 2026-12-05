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
