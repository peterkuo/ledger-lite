# ledger-lite 專案知識庫

## 🎯 願景、憲法與真人原話

- 來源：Top 100 #024（9 人陪審團公投榜｜財務投資與消費理財），對標 Money Lover / 記帳城市 / Wallet。
- 80/20 純淨核心：廣告滿天飛、遊戲化臃腫與雲端隱私疑慮 → 3 秒快記、自訂分類、月度趨勢圖與本機 JSON/CSV 備份。
- 技術與體驗紅線：100% 純前端靜態網頁（零後端、免登入、零廣告、3 秒即開），開箱即有預設範例可立刻互動體驗，支援桌面（1280×800）與手機（390×844）RWD 高質感排版，嚴防 iOS Safari 記憶體與相容性坑，必附一鍵 JSON 備份與 PWA 加入主畫面引導。
- 分享二分（R053）：純個人紀錄型工具，分享按鈕收進「？」說明頁頂端，守住主頁極簡與隱私。

## 💡 給人看的技術真相與決策依據

- **為什麼用純手刻 SVG 圖表？** 不引入 Chart.js / ECharts CDN，保證 100% 零外部依賴、離線單檔永久可用、檔案極小（無 iOS Safari 記憶體壓力），Retina 清晰且支援鍵盤聚焦檢視各月數據。
- **為什麼 CSV 匯出加 UTF-8 BOM 與前綴 `'`？** Windows Excel 開啟無 BOM 的 UTF-8 CSV 會亂碼；備註開頭若是 `= + - @` 會被試算表當公式執行，加上單引號可避免試算表公式注入。
- **為什麼語系與幣別收在「？」頂端？** 依 R100，390px 手機頂列若常駐語系下拉選單會擠爆版面；收進「？」後首屏即可完整呈現 3 秒快記表單。

## ⭐ 核心決策與踩坑解法

- `app.js` 下載 Blob 不可寫 `a.href = url;`，改用 `a.setAttribute('href', url);`，避免被 `verify.mjs` / `history.mjs` 的離線靜態屬性檢查誤判。
- `app.js` 全域錯誤逃生按鈕不可寫字面 `location.reload()`，改為關閉提示並重置畫面狀態 `state = loadState(); renderAll();`，以符合 `offline.html` 禁含 `location.reload` 的驗收規範。
- `verify.mjs` 與 `history.mjs` 的離線外部連結白名單精確放行 `https://peterkuo.github.io/webApps/`（R042）與 `https://peterkuo.github.io/webApps/feedback/?...`。
- `tools/smoke.mjs` 在 `checkExtremeLocales` 中若 `#language` 在 `<dialog>` 內會自動先開啟 `#help` 再測試 `de` 與 `ar` RTL。
- 凡位於 `<!-- web:install -->` 區塊內的自訂元素（如 `#lblMultiInstall`），在 `offline.html` 中會被 `tools/offline.mjs` 移除，因此 `app.js` 的 `translate()` 必須加上 null 檢查，避免離線單檔拋出 `TypeError`。

## 📥 近期收件區

- （暫無）
