# ledger-lite 專案交接

> **狀態：本機已驗收提交，待 GH 發布員單線建倉與 Pages 發布**

## 目標與使用情境

- 產品：**極簡本地記帳本 Ledger Lite**（9 人陪審團公投榜 #024｜財務投資與消費理財）
- 對標：Money Lover / 記帳城市 / Wallet
- 核心價值：零廣告、免登入、零上傳、開箱 3 秒快記、自訂分類、純 SVG 6 個月收支趨勢與分類甜甜圈圖、本機 JSON/CSV 備份與離線單檔。
- 目標裝置：全裝置 RWD（行動優先 `390×844` 首屏快記＋桌面 `1280×800` 雙欄一屏到位），屬 (C) 可泛化工具（不標記 `data-region`）。
- 分享歸類（R053）：純個人紀錄型工具，分享按鈕收進「？」說明頁頂端，僅分享乾淨網址，絕不含帳目資料。

## 使用者已確認的偏好、專案例外及原因

- 使用者當次明確授權一次完成實作、驗收、本機首次 `git commit`、登記 Local `catalog.mjs` 與釋放鎖，嚴守「新 App 首發 GH 單線解耦」規範（不在此對話執行 `gh repo create`、不空等冷卻、不推送 GitHub、不改 `webApps`）。
- `v001 · Beta`：頁首顯示 `v001 · Beta by TaiOne`（`version.js` 維持 `const RELEASE = 'v001';`）；核心記帳 UI 先採繁中＋英文雙語完整實作，其餘 16 語系共用說明與 `tools/directory-names.json` 18 語系名稱皆已齊備。
- 頂列依 R100 減肥，僅保留品牌圖示、在地名稱、版號署名與「？」按鈕；語系與幣別切換收進「？」頂端。

## 檔案分工、資料保存、版本與快取機制

- `index.html` / `style.css` / `app.js`：無印紙感極簡 UI、純原生 JS（零外部 CDN、零 `innerHTML` 拼接使用者文字）、inline SVG 圖示與圖表。
- `locales.js`：18 語系共用字串＋`appName`＋`moreApps`；產品文案在 `app.js` 的 `UI.en` / `UI['zh-TW']` 雙語維護，其他語系 fallback 英文。
- `site.js`：SW 註冊、瀏覽器自動更新／獨立安裝版手動更新（含 `hasUnsavedDraft()` 防中斷保護）、GoatCounter `/ledger-lite/` 統計（僅限正式站線上頂層開啟）。
- `download.js`：離線單檔 Blob 快照下載與 `Ctrl/⌘+S` 快捷鍵。
- `versions.js` / `history/index.json`：按需載入歷史版本（首發為空陣列 `[]`）。
- `sw.js`：雙軌快取隔離（`browser` 與 `manual`）。
- 儲存鍵：`ledger-lite.data.v1`（含 `schemaVersion: 1`、幣別、範例旗標、分類、紀錄）與 `ledger-lite.language`；僅使用 `localStorage.getItem/setItem/removeItem` 且全包 `try/catch`。

## 單檔離線版產生與驗收、授權和素材來源

- 執行 `node tools/prepare-preview.mjs` 產生 `v001` 版 `offline.html`（內嵌 CSS、JS 與完整 MIT `LICENSE`）。
- 客製化 SVG / PNG 圖示由 `tools/icons.mjs` 原創繪製（180/192/512 PNG），無第三方圖表或字型依賴。
- 離線白名單（`tools/verify.mjs` 與 `tools/history.mjs`）僅精確放行 R042 `https://peterkuo.github.io/webApps/` 與意見許願箱 `https://peterkuo.github.io/webApps/feedback/?...`。
- 授權：MIT License（`© 2026 TaiOne`），詳細權利盤點見 [RIGHTS.md](RIGHTS.md)。

## 施工前查核與適用規範

- 查核日期：2026-12-26。
- 已讀取 `webApp/AGENTS.md`、`webapp-kit/AGENTS.md`、`START.md`、`publishing.md`、`design.md`、`languages.md`、`legal.md`、`docs/TASTE.md`。
- 依範本 `.webapp-kit` 保留規則快照 `docs/WEBAPP-RULES.md`。

## 本機清單與 GitHub 公開目錄狀態

- `tools/directory-names.json`：已填妥全 18 語系自然名稱，通過 `validateDirectoryNames`。
- Local `catalog.mjs`：於本次交付完成 `--add ledger-lite` 與 `--refresh`。
- GitHub 公開 `webApps` 目錄：**待 GH 發布員單線建倉與投遞 `directory-queue`**。

## 預覽編號與本機指令

- 預覽版號：`v001 · Beta`（`version.js`：`const RELEASE = 'v001';`）
- 準備離線版：`node tools/prepare-preview.mjs`
- 靜態與規範驗證：`node --test tools/verify.mjs`
- 本機預覽：`node tools/preview.mjs`
- 共用庫快篩：`node ../webapp-kit/tools/stability-lint.mjs ledger-lite` 與 `node ../webapp-kit/tools/stability-smoke.mjs ledger-lite`

## GitHub 儲存庫、分支、Pages 來源、正式網址（規劃）

- 儲存庫：`peterkuo/ledger-lite`（待建立，公開）
- 分支 / Pages 來源：`main` 根目錄（`.nojekyll` 已附）
- 規劃正式網址：`https://peterkuo.github.io/ledger-lite/`
- GoatCounter 統計路徑：`/ledger-lite/`（`https://taione.goatcounter.com/count`）

## 已測項目與結果、實機待測項目

- 靜態單元測試 `node --test tools/verify.mjs`：19/19 PASS
- 共用庫靜態掃描 `stability-lint.mjs ledger-lite`：0 error(s), 0 warn(s)
- 共用庫混沌煙霧測試 `stability-smoke.mjs ledger-lite`：5/5 gates PASS
- 無頭瀏覽器 E2E（暫存腳本已刪除）：PASS — 重複 `id` 0、硬編碼根路徑 0；桌機 `1280×800` 與手機 `390×844` 皆 0 水平溢位；手機首屏主按鈕「記一筆」bottom `675px`（高 `48px`、`help` `44×44px`、Hit-Test 全過）；`zh-TW` / `de` / `ar`（`dir="rtl"`）切換無溢位；CRUD＋Top-Layer 5 秒 Undo Toast、SVG 6 個月趨勢長條＋結餘折線＋甜甜圈圖、自訂分類、JSON 備份（`schemaVersion: 1`）、CSV UTF-8 BOM 位元組與公式注入防護（`'=SUM(...)`）全過；`file://` 實開 `offline.html` 載入 9 筆範例並新增第 10 筆成功，0 `console.error` / `pageerror`。
- 實機待測：iOS Safari / iPadOS 主畫面多份安裝、Android Chrome `beforeinstallprompt` 安裝與鍵盤彈起高度、線上 GoatCounter 正式站入帳。

## 已知限制與下一步

- Beta 期產品內文為繁中＋英文雙語，其餘 16 語系產品文案待轉正前一次補齊。
- 待 GH 發布員單線建倉、推送 `main`、啟用 Pages、確認線上 `v001` 與 `offline.html` 後投遞 `directory-queue`。
- 轉正（移除 `Beta` 標記）前須補齊 16 語系產品文案並通過 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T12:30:46.154Z
- **GitHub 儲存庫**：https://github.com/peterkuo/ledger-lite（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/ledger-lite/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs ledger-lite --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
