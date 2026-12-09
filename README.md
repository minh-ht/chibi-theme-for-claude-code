# chibi-theme-for-claude-code

**English** · [繁體中文](README.zh-TW.md)

A chibi companion for the **Claude Code desktop app** and for **terminals that show pictures** (Ghostty, kitty, iTerm2 3.5+). It sits at the right end of the band above the prompt box and changes picture with what Claude is doing. The band is part of the chat column, so the chibi moves with the chat when you open a side panel and is never covered by one.

> This is a fork of [UNKNOWNREM/chibi-theme-for-claude-code](https://github.com/UNKNOWNREM/chibi-theme-for-claude-code). The original draws the chibi on the window's backdrop, where side panels cover it; this version draws it in the band above the prompt instead, and adds `/chibi bg`.

Set **owl** (default, original):

![owl set: idle, thinking, working, happy, error, rest](assets/demo-owl.png)

Set **book** (derived from another creator's character, see below):

![book set: idle, thinking, working, happy, error, rest](assets/demo-book.png)

| State | When it shows |
| --- | --- |
| idle | on start, after an interrupt, after a turn that had an error |
| thinking | right after you send a prompt |
| working | while Claude runs a tool |
| happy | a turn finished without errors (6 s, then back to idle) |
| error | a tool failed or was denied |
| rest | idle for 5 minutes |

## Install

At the prompt of a terminal session:

```
/plugin install chibi-theme-for-claude-code --marketplace minh-ht/chibi-theme-for-claude-code
```

From a shell:

```bash
claude plugin install chibi-theme-for-claude-code --marketplace minh-ht/chibi-theme-for-claude-code
```

In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `minh-ht/chibi-theme-for-claude-code`, then **Add plugin**.

## Use

- `/chibi` or `/chibi on` — turn it on (it also turns on at the start of each session)
- `/chibi off` — hide it for this session
- `/chibi set owl` or `/chibi set book` — pick the picture set (remembered across sessions)
- `/chibi demo` — cycle through all six pictures every 3.5 s; `/chibi on` ends the preview
- `/chibi anim on` (default) or `/chibi anim off` — the small animations in the terminal: blinks and the lantern's flicker (remembered across sessions)
- `/chibi bg panel` (default), `/chibi bg card` or `/chibi bg page` — the color behind the chibi inside the band, taken from the app's own theme, so it follows light and dark mode by itself. `panel` matches the band's own gray (remembered across sessions)
- `/chibi bg dark`, `/chibi bg light` or `/chibi bg off` — a fixed color instead: `dark` and `light` don't change with the mode, and `off` paints nothing

## Notes

- It draws in the desktop and mobile apps as SVG, and in the terminal as a real picture where the terminal can show one: Ghostty, kitty, or iTerm2 3.5 and later. There it is 6 rows tall, and it moves a little: the girl blinks where her eyes are open, the owl on her shoulder blinks on its own, and the lantern flickers. The **book** set blinks in idle, thinking, working and error. The frames are the same pixels with small areas repainted, so the art stays the same. Claude Code's reduce-motion setting can't reach the plugin, so `/chibi anim off` is the way to stop them. Other terminals show a dim line of text instead, such as "The owl chibi (idle)". Inside tmux it needs `allow-passthrough` and `focus-events` on. `/chibi bg` applies to the apps only. It doesn't touch the session's theme, so it works alongside backdrop mods.
- The band is a real row above the prompt: the chibi (96 px tall) pushes the conversation up by its height. The gray frame around the band is the app's own; `/chibi bg` paints only the area inside it. When the app shows a survey in the band, the chibi steps aside.
- It reacts to events only (prompt sent, tool run, turn finished). It does not read your prompt text, makes no network requests, starts no processes and reads no files of yours. The only things it keeps are the picture set and background you chose, in the plugin's own small settings store.
- Each picture is a pixel-vector drawing embedded in the SVG, because the desktop app does not load images inside an SVG. The pictures are small and blocky by design. In the terminal, the plugin turns the same drawing into raw pixels itself, so both show exactly the same picture.
- Two sets of six pictures. **owl** is original AI-generated artwork by the author (MIT). **book** is AI-generated from a character illustration by ZipZipPipe ([original](https://www.bilibili.com/opus/1239937623660691478)), via a setting sheet submitted by Ninon ([#124](https://github.com/lmy414/ai-girl-stickers/issues/124)); the archive lists its license status as unknown, and it is **not** covered by the MIT license. See `NOTICE.md`.

## License

[MIT](LICENSE)
