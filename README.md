# Ledger Lite

A minimalist, ad-free, local-first expense tracker for phones, tablets, and desktops. Log an expense or income in 3 seconds, organize custom categories, inspect monthly trends with crisp inline SVG charts, and keep full control with local JSON/CSV backups.

- **Status**: `v001 · Beta` (pending GitHub Pages deployment)
- **Live URL (planned)**: `https://peterkuo.github.io/ledger-lite/`
- **Public directory**: [Web App Directory](https://peterkuo.github.io/webApps/)

## Features

- **3-second quick entry**: Switch between Expense and Income, type an amount, tap a category, optionally add a note or date, and submit (press `Enter` on desktop).
- **Starter sample data**: Opens with 4 months of sample entries so you can explore the ledger and trend charts immediately. Clear them anytime in one tap with Undo support.
- **Ledger & inline editing**: Grouped by date with daily subtotals, keyword search, category filter, tap-to-edit dialog, and 5-second Undo toast after deleting.
- **Monthly trends & breakdown**: Zero-dependency inline SVG 6-month Income/Expense bar chart with Net line (click/tap any month to inspect exact figures) plus a category share donut chart.
- **Custom categories**: Add, rename, recolor, and choose minimalist icons for Expense and Income categories. Deleting a category in use safely migrates records to “Other”.
- **Local JSON & CSV backup**: Export full JSON backups (`schemaVersion: 1`), import JSON with merge or replace options, and export UTF-8 BOM CSV files (month or all) with spreadsheet formula-injection protection.
- **Multi-currency**: Switch between TWD, USD, EUR, JPY, GBP, HKD, and CNY in Help (`?`).
- **Languages**: Full English and Traditional Chinese (`zh-TW`) product UI in `v001 · Beta`, plus 18 localized shared Help/directory labels (`tools/directory-names.json`).

## Privacy & Page Views

All ledger entries, custom categories, and preferences stay strictly in your browser’s local storage with zero uploads, zero logins, and zero ads.

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/ledger-lite/` using a fixed title and random cache buster. It excludes URL parameters, fragments, user notes, amounts, and actions. Local previews, offline launches, and downloaded HTML files skip counting.

## Updates and Offline Use

Browser tabs check for a new release when opened or reloaded. An installed Home Screen app keeps a separate copy and updates only when you press **? → Check for updates and install**.

With the page focused, press `Ctrl+S`, `⌘S`, or open **? → Download offline HTML** to save a standalone single-file copy that works even offline without auto-updating.

- **iPhone / iPad**: Open in Safari → Share → Add to Home Screen. You can add multiple icons (e.g., Personal and Travel), each with isolated storage.
- **Android**: Open in Chrome → `⋮` menu → Install or Add to Home screen.

## Version History

Open Help (`?`) and expand **Version history** while online to open or download earlier fixed releases. Each archived copy runs with isolated preferences.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

Local static quality checks from sibling `webapp-kit`:

```sh
node ../webapp-kit/tools/stability-lint.mjs ledger-lite
node ../webapp-kit/tools/stability-smoke.mjs ledger-lite
```

## Author and License

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md) · [Rights](docs/RIGHTS.md)
