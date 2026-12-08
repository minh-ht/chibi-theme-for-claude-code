import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, Timer } from 'claude-code'

import type { Bg } from '../types'
import { isSetName, spritePixels, spriteSvg } from './scene'
import type { State } from './scene'

const COMMAND = 'chibi'
const SET_KEY = 'set'
const BG_KEY = 'bg'
const SET_NAMES = 'owl (original), book'

// The chibi sits at the right end of the band above the prompt. The band is
// part of the chat column, so it moves with the chat when a side panel opens
// and is never covered by one.
//
// States:
//   idle      on start, after an interrupt, after a turn that had an error
//   thinking  right after you send a prompt
//   working   while Claude runs a tool
//   error     a tool failed or was denied
//   happy     a turn finished without errors (6 s, then idle)
//   rest      idle for 5 minutes
const HEIGHT = 96
// In the terminal: rows tall, and a cell's height over its width (Ghostty's
// default font is about 2.1), which keeps the sprite's proportions.
const TERMINAL_ROWS = 6
const CELL_ASPECT = 2.1
const HAPPY_MS = 6000
const REST_MS = 5 * 60 * 1000
const DEMO_MS = 3500
const ORDER: State[] = ['idle', 'thinking', 'working', 'happy', 'error', 'rest']

// Palette names follow the app's light/dark mode, so the paint behind the chibi
// matches the theme on its own. panel (surface-2, the default) matches the
// band's own gray. page (surface-0) and card (surface-1) are other app
// surfaces. dark and light stay as fixed paints.
const BG_COLORS: Record<Bg, string | undefined> = {
  page: 'surface-0',
  card: 'surface-1',
  panel: 'surface-2',
  dark: '#191919',
  light: '#faf9f5',
  off: undefined,
}
const BG_NAMES = 'page, card, panel, dark, light or off'

const mood = atom({ plugin: 'chibi-theme-for-claude-code', key: 'mood' } as const, 'idle')
const set = atom({ plugin: 'chibi-theme-for-claude-code', key: 'set' } as const, 'owl')
const bg = atom({ plugin: 'chibi-theme-for-claude-code', key: 'bg' } as const, 'panel')
const isOn = atom({ plugin: 'chibi-theme-for-claude-code', key: 'isOn' } as const, true)

function isBg(value: unknown): value is Bg {
  return typeof value === 'string' && Object.hasOwn(BG_COLORS, value)
}

// Module variables: they start over on a reload.
let isDemo = false
let hadError = false
let demoIndex = 0
let timer: Timer | undefined

function cancelTimer(): void {
  timer?.cancel()
  timer = undefined
}

async function show($: EngineInterface, state: State, force = false): Promise<void> {
  if (!force && isDemo) return
  cancelTimer()
  await update($, mood, () => state)

  if (isDemo) return
  if (state === 'happy') timer = $.clock.after(HAPPY_MS, () => void show($, 'idle'))
  if (state === 'idle') timer = $.clock.after(REST_MS, () => void show($, 'rest'))
}

function stopDemo(): void {
  isDemo = false
  cancelTimer()
}

async function demoStep($: EngineInterface): Promise<void> {
  if (!isDemo) return
  const state = ORDER[demoIndex % ORDER.length] ?? 'idle'
  demoIndex += 1
  await show($, state, true)
  if (isDemo) timer = $.clock.after(DEMO_MS, () => void demoStep($))
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: COMMAND,
      description: 'Chibi above the prompt: /chibi on, off, demo, set owl|book, bg page|card|panel|dark|light|off',
    })
    const savedSet = await $.store.get(SET_KEY)
    if (isSetName(savedSet)) await update($, set, () => savedSet)
    const savedBg = await $.store.get(BG_KEY)
    if (isBg(savedBg)) await update($, bg, () => savedBg)
    await show($, 'idle', true)

    return next(e)
  })

  on('command.run', { command: COMMAND }, async ($, e) => {
    const [arg = '', value] = e.args.trim().toLowerCase().split(/\s+/)

    if (arg === 'set') {
      if (!isSetName(value)) {
        return { text: `Picture set is ${await read($, set)}. Usage: /chibi set owl or /chibi set book (${SET_NAMES})` }
      }
      await update($, set, () => value)
      await $.store.set(SET_KEY, value)

      return { text: `Picture set changed to ${value}. It's kept for later sessions.` }
    }

    if (arg === 'bg') {
      if (!isBg(value)) {
        return { text: `Background is ${await read($, bg)}. Usage: /chibi bg ${BG_NAMES}` }
      }
      await update($, bg, () => value)
      await $.store.set(BG_KEY, value)

      return { text: `Background set to ${value}. It's kept for later sessions.` }
    }

    if (arg === 'demo') {
      stopDemo()
      await update($, isOn, () => true)
      isDemo = true
      demoIndex = 0
      await demoStep($)

      return { text: `Previewing: every ${DEMO_MS / 1000} s, idle → thinking → working → happy → error → rest. /chibi on ends the preview.` }
    }

    if (arg === 'off') {
      stopDemo()
      await update($, isOn, () => false)

      return { text: 'Chibi hidden. /chibi on shows it again.' }
    }

    if (arg === '' || arg === 'on') {
      stopDemo()
      await update($, isOn, () => true)
      await show($, 'idle', true)

      return { text: 'Chibi shown above the prompt. It changes with what Claude is doing.' }
    }

    return { text: 'Usage: /chibi on, /chibi off, /chibi demo, /chibi set owl|book or /chibi bg page|card|panel|dark|light|off' }
  })

  // Events only: the prompt text is never read.
  on('prompt.submit', async ($, e, next) => {
    hadError = false
    await show($, 'thinking')

    return next(e)
  })
    .catch(($, e, next) => next(e))

  on('tool.call', async ($, e, next) => {
    await show($, 'working')
    const ran = await next(e)
    const isFailed = ran.deny !== undefined || ran.isError === true
    hadError = hadError || isFailed
    await show($, isFailed ? 'error' : 'working')

    return ran
  })
    .catch(($, e, next) => next(e))

  on('turn.complete', async ($, e, next) => {
    await show($, hadError ? 'idle' : 'happy')

    return next(e)
  })
    .catch(($, e, next) => next(e))

  on('turn.abort', async ($, e, next) => {
    await show($, 'idle')

    return next(e)
  })
    .catch(($, e, next) => next(e))

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey || !(await read($, isOn))) return next(e)

    const state = await read($, mood)
    const chosen = await read($, set)
    const alt = `The ${chosen} chibi (${state})`

    // The terminal draws the sprite as real pixels where it can (kitty,
    // Ghostty, iTerm2 3.5+) and the alt text elsewhere. A new source on a
    // redraw replaces the picture in place, so a mood change needs no blit.
    if (e.surface === 'terminal') {
      const { Box, Image } = $.ui.resolve(e)
      const pixels = spritePixels(chosen, state)
      const columns = Math.round((TERMINAL_ROWS * CELL_ASPECT * pixels.width) / pixels.height)

      return (
        <Box justifyContent="flex-end" flexGrow={1}>
          <Image key="chibi" source={pixels} columns={columns} rows={TERMINAL_ROWS} alt={alt} />
        </Box>
      )
    }

    if (e.surface !== 'desktop' && e.surface !== 'mobile') return next(e)
    const color = BG_COLORS[await read($, bg)]
    const { Box, Svg } = $.ui.resolve(e)

    return (
      <Box justifyContent="flex-end" flexGrow={1} backgroundColor={color}>
        <Svg source={spriteSvg(chosen, state)} alt={alt} height={HEIGHT} />
      </Box>
    )
  })
}
