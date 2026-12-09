# chibi-theme-for-claude-code

[English](README.md) · **繁體中文**

Claude Code **桌面版**與**能顯示圖片的終端機**（Ghostty、kitty、iTerm2 3.5 以上）的 Q 版小人：位在提示框上方橫條的右端，依 Claude 正在做的事自動換圖。橫條屬於聊天欄，所以打開側邊面板時小人會跟著聊天欄移動，不會被面板蓋住。

> 本專案是 [UNKNOWNREM/chibi-theme-for-claude-code](https://github.com/UNKNOWNREM/chibi-theme-for-claude-code) 的分支。原版把小人畫在視窗背景上，會被側邊面板蓋住；這個版本改畫在提示框上方的橫條，並新增 `/chibi bg`。

圖組 **owl**（預設，原創）：

![owl 圖組：待機、思考中、工作中、開心、出錯、休息](assets/demo-owl.png)

圖組 **book**（衍生自他人角色，見下方說明）：

![book 圖組：待機、思考中、工作中、開心、出錯、休息](assets/demo-book.png)

| 狀態 | 何時顯示 |
| --- | --- |
| 待機 | 開啟時、被中斷時、整個回合有出錯之後 |
| 思考中 | 你送出提問之後 |
| 工作中 | Claude 執行工具時 |
| 開心 | 回合順利結束（顯示 6 秒後回到待機） |
| 出錯 | 工具失敗或被拒絕 |
| 休息 | 待機超過 5 分鐘 |

### 安裝

終端機工作階段的提示列：

```
/plugin install chibi-theme-for-claude-code --marketplace minh-ht/chibi-theme-for-claude-code
```

在 shell 裡：

```bash
claude plugin install chibi-theme-for-claude-code --marketplace minh-ht/chibi-theme-for-claude-code
```

桌面版不能執行 `/plugin`：點提示框旁的 **+**，選 **Plugins**，**Add marketplace** 填入 `minh-ht/chibi-theme-for-claude-code`，再按 **Add plugin**。

### 使用

- `/chibi` 或 `/chibi on`：開啟（每個新工作階段開始時也會自動開啟）
- `/chibi off`：在這個工作階段隱藏
- `/chibi set owl` 或 `/chibi set book`：選圖組（下次開啟也會沿用）
- `/chibi demo`：每 3.5 秒輪流顯示六張圖；`/chibi on` 結束預覽
- `/chibi anim on`（預設）或 `/chibi anim off`：終端機中的小動畫，包括眨眼與燈籠閃爍（下次開啟也會沿用）
- `/chibi bg panel`（預設）、`/chibi bg card` 或 `/chibi bg page`：橫條內小人後方的底色，取自桌面版本身的主題色，會自動跟著淺色／深色模式切換。`panel` 與橫條原本的灰色相同（下次開啟也會沿用）
- `/chibi bg dark`、`/chibi bg light` 或 `/chibi bg off`：改用固定的顏色。`dark` 與 `light` 不隨模式改變，`off` 則不上色

### 注意

- 桌面版與行動版以 SVG 顯示；終端機若能顯示圖片（Ghostty、kitty、iTerm2 3.5 以上）則以真正的圖片顯示，高 6 列，並帶有小動畫：女孩睜著眼時會眨眼，肩上的貓頭鷹會自己眨眼，燈籠會閃爍。**book** 圖組在待機、思考、工作與出錯時會眨眼。每一格都是同一張像素圖、只重畫一小塊，所以畫風不變。外掛讀不到 Claude Code 的「減少動態效果」設定，要停止動畫請用 `/chibi anim off`。其他終端機改顯示一行淡色文字，例如「The owl chibi (idle)」。在 tmux 內需開啟 `allow-passthrough` 與 `focus-events`。`/chibi bg` 只作用於桌面版與行動版。不改動工作階段的主題，可與背景類 mod 並用。
- 橫條是提示框上方實際佔位的一列：小人高 96 px，會把對話往上推同樣的高度。橫條外圍的灰框屬於桌面版本身，`/chibi bg` 只塗框內的區域。桌面版在橫條顯示問卷時，小人會先讓位。
- 只依事件反應（送出提問、執行工具、回合結束），不讀你的提問文字，不發網路請求、不啟動程序、不讀你的檔案。唯一保存的是你選的圖組和底色，存在外掛自己的小設定檔裡。
- 每張圖都是內嵌在 SVG 裡的像素向量圖，因為桌面版不會載入 SVG 內的圖片，所以畫面刻意是小而有方塊感的風格。在終端機中，外掛會自行把同一張圖轉成像素，兩邊顯示的圖完全相同。
- 內含兩組各六張圖。**owl** 是作者自行以 AI 生成的原創作品（MIT）。**book** 是以 ZipZipPipe 的角色立繪為參考、由 AI 生成（[原作](https://www.bilibili.com/opus/1239937623660691478)），實際參考的是 Ninon 投稿的設定圖（[#124](https://github.com/lmy414/ai-girl-stickers/issues/124)）；存檔標註其授權狀態為「不明」，**不在** MIT 授權範圍內，詳見 `NOTICE.md`。

## 授權

[MIT](LICENSE)
