# ledger-lite 專案規則

此為獨立的 GitHub Pages 純靜態 Web App（極簡本地記帳本 Ledger Lite，`v001 · Beta`）。先讀全域指示指定的共用庫，或相鄰的 `../webapp-kit/AGENTS.md` 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

- 每次施工先依共用開工流程檢查規範更新，按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（必先完整讀完第一、二層，絕不擅改真人原話與憲法）、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。
- 只有本產品負責窗口可依授權改本產品；討論定案、出現隱性技術取捨、解坑或換題時自動更新 `docs/KNOWLEDGE.md`。
- 本專案屬純個人紀錄型工具，依 R053 分享按鈕收進「？」說明頁頂端，僅分享乾淨網址，絕不含帳目資料。
- App 交付內容修改後先核對 `origin/main`（首次待 GH 發布），第一次預覽前執行 `node tools/prepare-preview.mjs`，再跑 `node --test tools/verify.mjs` 與 `webapp-kit` 的 `stability-lint.mjs` / `stability-smoke.mjs`，確認 `offline.html` 與來源同步。
- **GH 單線發布解耦**：本專案首發完成本機驗收與 `git commit` 後，統一由常駐窗口「GH 發布員」單線建倉 `peterkuo/ledger-lite`、推送、啟用 Pages 並投遞 `directory-queue`。

## 本專案特有規格

- **產品定位**：Top 100 #024（對標 Money Lover / 記帳城市 / Wallet）的 80/20 純淨核心 — 零廣告、免登入、零上傳、3 秒快記、自訂分類、純 SVG 月度趨勢圖與本機 JSON/CSV 備份。
- **語系政策**：屬 (C) 可泛化工具（不標記 `data-region`）；`v001 · Beta` 先以繁中＋英文雙語完整呈現核心記帳介面（其餘 16 語系共用說明與頁首完整、產品介面優雅 fallback 英文），`tools/directory-names.json` 已填妥全 18 語系名稱。轉正前補齊 16 語系產品文案並通過 5 角色 Persona QA。
- **版號顯示**：`version.js` 維持標準格式 `const RELEASE = 'v001';`，頁首與「？」說明顯示 `v001 · Beta` 與純文字 `by TaiOne`。
- **資料與安全**：本機儲存鍵 `ledger-lite.data.v1`（`schemaVersion: 1`）與 `ledger-lite.language`；只使用 `.getItem` / `.setItem` / `.removeItem` 並全包 `try/catch`；CSV 匯出含 UTF-8 BOM 與公式注入防護；`offline.html` 與 `history.mjs` 白名單僅放行 `webApps/` 首頁（R042）與 `webApps/feedback/` 許願箱。
- **頂列與 R100**：主頁頂列僅留品牌標誌、在地名稱、`v001 · Beta by TaiOne` 與「？」按鈕；語系與幣別設定收進「？」頂端，確保手機 `390×844` 首屏完整容納 3 秒快記表單。
