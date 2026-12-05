export type Mood = 'idle' | 'thinking' | 'working' | 'happy' | 'error' | 'rest'
export type ChibiSet = 'owl' | 'book'
export type Bg = 'dark' | 'light' | 'off'

declare module 'claude-code' {
  interface PluginState {
    'chibi-theme-for-claude-code': { mood: Mood; set: ChibiSet; bg: Bg; isOn: boolean }
  }
}
