# 計概多選題練習網站

## 怎麼打開
**直接雙擊 `index.html`** 就能作答。收錄兩本課本：Brookshear《Computer Science: An Overview》第 0～12 章，以及 Forouzan《Foundations of Computer Science》第 1～22 章與附錄 B（UML），另有「課外延伸」題庫（資料結構、演算法、AIMA 人工智慧、機器學習、資料科學等兩本課本沒教的考點）。都是固定題庫，免費、可離線。

## （選用）AI 即時出題
目前沒有啟用。之後如果有 Claude API 憑證，可以雙擊 `啟動出題網站.bat`，首頁就會多出「AI 即時出題」，每次依課本內容重新出題。
這個功能用 Claude API，依用量計費，40 題約 US$1（Sonnet 約 US$0.5）。沒有憑證時，網頁只會顯示固定題庫。
AI 出的題目沒有經過人工驗算。

## AI 即時出題：設定 Claude API（選用，只需做一次）
Claude API 和 claude.ai / Claude Code 訂閱是**分開的帳號與計費**，需要在 Claude Console（platform.claude.com）開帳戶並儲值。
二選一：

**方法 1：瀏覽器登入（建議，不需要自己保管金鑰）**
1. 安裝 Anthropic CLI `ant`（Windows：到 https://github.com/anthropics/anthropic-cli/releases 下載 Windows zip，或用 WSL / `go install`）
2. 在自己的終端機執行 `ant auth login`，在跳出的瀏覽器頁面登入 Claude Console 並選擇組織
3. 重新執行 `啟動出題網站.bat`

> 注意：若 Claude Code 提示它自己的 `/login` 快過期或已失效，請先在 Claude Code 執行 `/login`。否則 Claude Code 可能自動改用這個 Console 登入，對話會改由 Console 組織計費。

**方法 2：API 金鑰**
1. 到 https://platform.claude.com/keys/api-keys 建立金鑰
2. 在 PowerShell 執行（把 `你的金鑰` 換掉；金鑰只存在你電腦的使用者環境變數裡）：
   `setx ANTHROPIC_API_KEY "你的金鑰"`
3. 關掉所有終端機視窗後，重新執行 `啟動出題網站.bat`

金鑰不要貼到聊天、網頁或任何檔案裡。網頁本身拿不到金鑰，只有本機伺服器 `server.py` 會用它呼叫 API。

可選設定（環境變數）：`QUIZ_MODEL`（預設模型，`claude-opus-5-5` 或 `claude-sonnet-5-5`）、`QUIZ_PORT`（預設 8000）。

## 功能
- 深色背景；清大計分：每題 3 分，全對 3 分、錯一個選項 3/5、錯兩個 1/5、錯更多或未作答 0 分
- 練習模式：每題可按「看答案」立即顯示詳解與課本頁碼；測驗模式：交卷後才顯示
- 錯題自動記錄（AI 題目也會連題目一起保存）、最近成績、進度存在瀏覽器
- AI 會記住最近出過的題幹，下次盡量不重複
- 鍵盤：A–E 或 1–5 選選項、Enter 看答案 / 下一題、← → 換題

## 檔案結構
- `啟動出題網站.bat` — 啟動本機伺服器（第一次會自動安裝 `anthropic` 套件）
- `server.py` — 本機伺服器＋AI 出題（Claude API）
- `textbook/ch0.txt ～ ch12.txt`、`f1.txt ～ f22.txt`、`fB.txt` — 從課本 PDF 擷取的文字（標好課本頁碼），AI 出題用 （有版權，不放進 GitHub；AI 出題模式需自行從課本 PDF 擷取）
- `index.html`、`js/app.js`、`js/bank.js`、`style.css` — 網頁
- `data/ch0.js ～ ch12.js` — Brookshear 固定題庫
- `data/f1.js ～ f22.js`、`fB.js` — Foundations（Forouzan）固定題庫
- `data/x1.js ～ x7.js` — 課外延伸題庫（資料結構、演算法、AIMA、機器學習、系統與網路補充、資料科學）；沒有課本頁碼，詳解標註參考主題或 AIMA 4e 章節

## 新增章節
1. 把課本文字放到 `textbook/chN.txt`（每頁開頭 `=== Textbook p.頁碼 ===`）
2. 在 `server.py` 的 `CHAPTERS` 和 `js/bank.js` 的 `CHAPTER_META` 各加一行
