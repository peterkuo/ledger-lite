'use strict';

const el = id => document.getElementById(id);
const APP_ID = 'ledger-lite';
const DATA_KEY = 'ledger-lite.data.v1';
const LANG_KEY = 'ledger-lite.language';
const SCHEMA_VERSION = 1;
const MAX_AMOUNT = 999999999;
const BETA_TAG = 'Beta';
const SHARE_URL = 'https://peterkuo.github.io/ledger-lite/';

const CURRENCIES = {
  TWD: { symbol: 'NT$', decimals: 0 },
  USD: { symbol: '$', decimals: 2 },
  EUR: { symbol: '€', decimals: 2 },
  JPY: { symbol: '¥', decimals: 0 },
  GBP: { symbol: '£', decimals: 2 },
  HKD: { symbol: 'HK$', decimals: 2 },
  CNY: { symbol: 'CN¥', decimals: 2 }
};

const PALETTE = [
  '#345747', '#9c4237', '#4a6572', '#8f6b3a',
  '#5d576b', '#4d7263', '#a05d4f', '#6b705c'
];

const ICON_PATHS = {
  food: ['M6 3v7a2 2 0 0 0 4 0V3', 'M8 12v9', 'M16 3v18', 'M16 3a3 3 0 0 1 3 3v5h-3'],
  transit: ['M5 11l1.5-6h11L19 11v7a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H8v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7Z', 'M5 11h14', 'M8 14h.01', 'M16 14h.01'],
  bag: ['M6 8h12l1 12H5L6 8Z', 'M9 8V6a3 3 0 0 1 6 0v2'],
  coffee: ['M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Z', 'M16 10h2a2.5 2.5 0 0 1 0 5h-2', 'M8 4v2', 'M12 4v2'],
  home: ['M4 11l8-7 8 7', 'M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9', 'M10 20v-5h4v5'],
  health: ['M12 5v14', 'M5 12h14', 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z'],
  cart: ['M4 5h2l2 10h9l2-7H7', 'M9 19a1 1 0 1 0 0 0.01', 'M16 19a1 1 0 1 0 0 0.01'],
  wallet: ['M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z', 'M16 11h4v4h-4a2 2 0 0 1 0-4Z'],
  briefcase: ['M4 8h16v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8Z', 'M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2', 'M4 12h16'],
  trend: ['M4 17l5-5 4 4 7-8', 'M15 8h5v5'],
  gift: ['M4 10h16v10H4V10Z', 'M3 7h18v3H3V7Z', 'M12 7v13', 'M12 7c-1.8 0-3-1-3-2.2S10.2 3 12 5c1.8-2 3-1.4 3-.2S13.8 7 12 7Z'],
  tag: ['M4 12l8-8h7v7l-8 8-7-7Z', 'M15.5 7.5h.01']
};

const ICON_KEYS = Object.keys(ICON_PATHS);

const UI = {
  en: {
    appTitle: 'Ledger Lite',
    balance: 'Balance',
    expense: 'Expense',
    income: 'Income',
    amount: 'Amount',
    category: 'Category',
    customBtn: 'Custom',
    date: 'Date',
    note: 'Note',
    notePlaceholder: 'Note (optional)',
    addEntry: 'Add entry',
    tabLedger: 'Ledger',
    tabTrends: 'Trends',
    tabManage: 'Backup & Tags',
    sampleBanner: 'Showing sample records',
    startFresh: 'Start fresh',
    searchPlaceholder: 'Search notes or categories',
    allCategories: 'All categories',
    emptyMonth: 'No records for this month yet.',
    emptyFilter: 'No matching records found.',
    trendTitle: '6-Month Trend',
    net: 'Net',
    breakdownTitle: 'Category Breakdown',
    noDataChart: 'Add records to view breakdown.',
    catMgrTitle: 'Categories',
    newCategoryBtn: '+ New category',
    backupTitle: 'Backup & Export',
    backupHint: 'All records stay on this device. Export a JSON backup regularly to keep your data safe.',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    exportCsvMonth: 'CSV (month)',
    exportCsvAll: 'CSV (all)',
    loadSample: 'Load sample data',
    clearAll: 'Clear all records',
    shareTool: 'Share tool',
    shareHint: 'Shares the clean app link only — never your records.',
    shareText: 'Ledger Lite — minimalist offline expense tracker. Zero ads, no login, local JSON/CSV backup.',
    shareCopied: 'App link copied.',
    currencyPref: 'Currency',
    guideTitle: 'Quick Guide',
    guideP1: '3-second entry: choose Expense or Income, enter an amount, tap a category, and press Add entry. Press Enter to log quickly.',
    guideP2: 'Edit or undo: tap any row in Ledger to edit or delete it. Deleted records show an Undo button for 5 seconds.',
    guideP3: 'Backup & privacy: everything stays locally in your browser with zero uploads. Use Export JSON regularly or download the offline HTML file.',
    multiInstall: 'iPhone / iPad lets you add multiple separate icons to the Home Screen (e.g., Personal and Travel), each keeping its own records. Android Chrome icons usually share one storage.',
    pwaInstall: 'Install to Home Screen',
    editTitle: 'Edit entry',
    saveChanges: 'Save changes',
    deleteBtn: 'Delete',
    newCatTitle: 'New category',
    editCatTitle: 'Edit category',
    catNameLabel: 'Name',
    catIconLabel: 'Icon',
    catColorLabel: 'Color',
    saveCategory: 'Save category',
    undo: 'Undo',
    cancel: 'Cancel',
    confirmTitle: 'Confirm',
    addedToast: 'Added',
    savedToast: 'Saved',
    deletedToast: 'Deleted',
    restoredToast: 'Restored',
    exportedJsonToast: 'JSON backup downloaded.',
    exportedCsvToast: 'CSV exported.',
    importedToast: 'Backup imported.',
    clearedToast: 'All records cleared.',
    sampleLoadedToast: 'Sample records loaded.',
    sampleCleared: 'Sample records removed.',
    conflict: 'Another tab changed the ledger. Check the latest records and try again.',
    singleTab: 'Use one tab only. This browser cannot coordinate simultaneous saves.',
    catSavedToast: 'Category saved.',
    catDeletedToast: 'Category deleted.',
    errAmount: 'Enter a positive amount (up to 999,999,999).',
    errDate: 'Choose a valid date.',
    errCatName: 'Enter a category name (max 20 characters).',
    errImportInvalid: 'Invalid backup file. Expected a Ledger Lite JSON export.',
    errStorageFull: 'Storage is full. Export a JSON backup and clear old entries.',
    errGeneric: 'Something went wrong. Your saved data is safe.',
    reloadBtn: 'Reload',
    clearConfirmTitle: 'Clear all records?',
    clearConfirmBody: 'This removes every record in your ledger. You can click Undo right after clearing.',
    clearConfirmAction: 'Clear all',
    sampleClearTitle: 'Clear sample records?',
    sampleClearBody: 'Removes the starter sample entries so you can start your own ledger cleanly.',
    sampleClearAction: 'Clear samples',
    importTitle: 'Import JSON backup',
    importBody: 'Found {n} record(s) and {c} category(s). Merge keeps existing items; Replace overwrites them.',
    importMerge: 'Merge into ledger',
    importReplace: 'Replace all data',
    delCatTitle: 'Delete category?',
    delCatBody: '“{name}” is used by {n} record(s). Those records will move to “Other”.',
    delCatAction: 'Delete category',
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    jumpToday: 'Jump to current month',
    otherName: 'Other',
    entryCount: '{n} items',
    defaultExpense: {
      food: 'Food',
      transit: 'Transit',
      daily: 'Daily',
      coffee: 'Coffee',
      home: 'Housing',
      health: 'Health',
      shopping: 'Shopping',
      other_exp: 'Other'
    },
    defaultIncome: {
      salary: 'Salary',
      bonus: 'Bonus',
      invest: 'Invest',
      other_inc: 'Other'
    },
    sampleNotes: {
      bento: 'Lunch bento',
      mrt: 'Metro pass',
      groceries: 'Supermarket',
      latte: 'Latte',
      rent: 'Monthly rent',
      pharmacy: 'Pharmacy',
      shoes: 'Running socks',
      salary: 'Monthly salary',
      dividend: 'ETF dividend',
      dinner: 'Dinner noodles',
      taxi: 'Cab ride',
      utilities: 'Power & water',
      bonus: 'Quarterly bonus'
    }
  },
  'zh-TW': {
    appTitle: '極簡記帳本',
    balance: '結餘',
    expense: '支出',
    income: '收入',
    amount: '金額',
    category: '分類',
    customBtn: '自訂',
    date: '日期',
    note: '備註',
    notePlaceholder: '備註（選填）',
    addEntry: '記一筆',
    tabLedger: '明細',
    tabTrends: '趨勢',
    tabManage: '分類與備份',
    sampleBanner: '目前顯示範例資料',
    startFresh: '清空範例',
    searchPlaceholder: '搜尋備註或分類',
    allCategories: '全部分類',
    emptyMonth: '這個月份還沒有紀錄。',
    emptyFilter: '找不到符合條件的紀錄。',
    trendTitle: '近 6 個月趨勢',
    net: '結餘',
    breakdownTitle: '本月分類佔比',
    noDataChart: '新增紀錄後即可查看統計。',
    catMgrTitle: '自訂分類',
    newCategoryBtn: '+ 新增分類',
    backupTitle: '備份與匯出',
    backupHint: '所有帳目只存在這台裝置。建議定期匯出 JSON 備份，換機或清除快取更安心。',
    exportJson: '匯出 JSON',
    importJson: '匯入 JSON',
    exportCsvMonth: 'CSV（本月）',
    exportCsvAll: 'CSV（全部）',
    loadSample: '載入範例資料',
    clearAll: '清空全部紀錄',
    shareTool: '分享此工具',
    shareHint: '只分享乾淨的工具網址，絕不包含你的帳目資料。',
    shareText: '極簡記帳本 Ledger Lite — 零廣告、免登入、純本機離線記帳與 JSON/CSV 備份。',
    shareCopied: '已複製工具網址。',
    currencyPref: '幣別',
    guideTitle: '快速說明',
    guideP1: '3 秒快記：選「支出／收入」、輸入金額、點一下分類，再按「記一筆」（桌面可直接按 Enter）。',
    guideP2: '編輯與復原：在「明細」點擊任何一筆即可修改或刪除；刪除後 5 秒內可按「復原」。',
    guideP3: '隱私與備份：資料只保存在本機瀏覽器，絕不上傳。可隨時匯出 JSON 備份或下載離線單檔 HTML。',
    multiInstall: 'iPhone / iPad 可將同一網址多次加入主畫面（如「日常帳本」「旅遊帳本」），各自保存獨立紀錄；Android Chrome 多個圖示通常共用同一份資料。',
    pwaInstall: '安裝到主畫面',
    editTitle: '編輯紀錄',
    saveChanges: '儲存變更',
    deleteBtn: '刪除',
    newCatTitle: '新增分類',
    editCatTitle: '編輯分類',
    catNameLabel: '分類名稱',
    catIconLabel: '圖示',
    catColorLabel: '顏色',
    saveCategory: '儲存分類',
    undo: '復原',
    cancel: '取消',
    confirmTitle: '確認',
    addedToast: '已記帳',
    savedToast: '已儲存',
    deletedToast: '已刪除',
    restoredToast: '已復原',
    exportedJsonToast: '已下載 JSON 備份檔。',
    exportedCsvToast: '已匯出 CSV 試算表。',
    importedToast: '已匯入備份資料。',
    clearedToast: '已清空全部紀錄。',
    sampleLoadedToast: '已載入範例資料。',
    sampleCleared: '已移除範例紀錄。',
    conflict: '其他分頁已更新帳本，本次未寫入。請核對最新紀錄後重試。',
    singleTab: '此瀏覽器不支援協調同時寫入，請只用一個分頁。',
    catSavedToast: '已儲存分類。',
    catDeletedToast: '已刪除分類。',
    errAmount: '請輸入大於 0 的有效金額（上限 999,999,999）。',
    errDate: '請選擇有效日期。',
    errCatName: '請輸入分類名稱（最多 20 字）。',
    errImportInvalid: '備份檔格式不正確，請選擇 Ledger Lite 匯出的 JSON 檔案。',
    errStorageFull: '瀏覽器空間已滿，請先匯出 JSON 備份並清理舊資料。',
    errGeneric: '發生未預期的問題，既有資料仍安全保留。',
    reloadBtn: '重新載入',
    clearConfirmTitle: '要清空全部紀錄嗎？',
    clearConfirmBody: '這會移除帳本中的所有紀錄；執行後 5 秒內仍可點「復原」。',
    clearConfirmAction: '確認清空',
    sampleClearTitle: '要清空範例資料嗎？',
    sampleClearBody: '移除開箱範例紀錄，方便你從零開始記帳。',
    sampleClearAction: '清空範例',
    importTitle: '匯入 JSON 備份',
    importBody: '偵測到 {n} 筆紀錄、{c} 個分類。「合併」保留現有資料；「取代」會覆蓋目前帳本。',
    importMerge: '合併至目前帳本',
    importReplace: '取代全部資料',
    delCatTitle: '要刪除這個分類嗎？',
    delCatBody: '「{name}」目前有 {n} 筆紀錄，刪除後這些紀錄會移至「其他」。',
    delCatAction: '刪除分類',
    prevMonth: '上個月',
    nextMonth: '下個月',
    jumpToday: '回到本月',
    otherName: '其他',
    entryCount: '{n} 筆',
    defaultExpense: {
      food: '餐飲',
      transit: '交通',
      daily: '日用',
      coffee: '咖啡',
      home: '居家',
      health: '醫療',
      shopping: '購物',
      other_exp: '其他'
    },
    defaultIncome: {
      salary: '薪資',
      bonus: '獎金',
      invest: '投資',
      other_inc: '其他'
    },
    sampleNotes: {
      bento: '午餐便當',
      mrt: '捷運月票',
      groceries: '全聯採買',
      latte: '拿鐵咖啡',
      rent: '本月房租',
      pharmacy: '藥局用品',
      shoes: '運動襪',
      salary: '本月薪資',
      dividend: 'ETF 配息',
      dinner: '晚餐麵食',
      taxi: '計程車',
      utilities: '水電費',
      bonus: '季獎金'
    }
  }
};

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function ui() {
  return UI[currentLang()] || UI.en;
}

function defaultCurrencyForLang(code) {
  if (code === 'zh-TW') return 'TWD';
  if (code === 'ja') return 'JPY';
  if (code === 'zh-CN') return 'CNY';
  if (['de', 'fr', 'it', 'es', 'pt'].includes(code)) return 'EUR';
  return 'USD';
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function todayStr() {
  const d = new Date();
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}

function monthStr(date = new Date()) {
  return date.getFullYear() + '-' + pad2(date.getMonth() + 1);
}

function shiftMonth(ym, delta) {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return monthStr(d);
}

function safeId(prefix) {
  return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
}

function roundMoney(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

function parseAmount(raw) {
  const clean = String(raw ?? '').trim().replaceAll(',', '');
  if (!clean || !/^\d+(?:\.\d{1,2})?$/.test(clean)) return null;
  const num = Number(clean);
  if (!Number.isFinite(num) || num <= 0 || num > MAX_AMOUNT) return null;
  return roundMoney(num);
}

function validDate(str) {
  if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
  const [y, m, d] = str.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

function makeSvg(iconKey, size = 16) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.9');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const paths = ICON_PATHS[iconKey] || ICON_PATHS.tag;
  for (const d of paths) {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', d);
    svg.appendChild(p);
  }
  return svg;
}

function buildDefaultCategories(langCode) {
  const copy = UI[langCode] || UI.en;
  return [
    { id: 'food', type: 'expense', name: copy.defaultExpense.food, icon: 'food', color: '#9c4237', builtin: true },
    { id: 'transit', type: 'expense', name: copy.defaultExpense.transit, icon: 'transit', color: '#4a6572', builtin: true },
    { id: 'daily', type: 'expense', name: copy.defaultExpense.daily, icon: 'cart', color: '#8f6b3a', builtin: true },
    { id: 'coffee', type: 'expense', name: copy.defaultExpense.coffee, icon: 'coffee', color: '#a05d4f', builtin: true },
    { id: 'home', type: 'expense', name: copy.defaultExpense.home, icon: 'home', color: '#5d576b', builtin: true },
    { id: 'health', type: 'expense', name: copy.defaultExpense.health, icon: 'health', color: '#4d7263', builtin: true },
    { id: 'shopping', type: 'expense', name: copy.defaultExpense.shopping, icon: 'bag', color: '#6b705c', builtin: true },
    { id: 'other_exp', type: 'expense', name: copy.defaultExpense.other_exp, icon: 'tag', color: '#6f7368', builtin: true },
    { id: 'salary', type: 'income', name: copy.defaultIncome.salary, icon: 'wallet', color: '#345747', builtin: true },
    { id: 'bonus', type: 'income', name: copy.defaultIncome.bonus, icon: 'gift', color: '#4d7263', builtin: true },
    { id: 'invest', type: 'income', name: copy.defaultIncome.invest, icon: 'trend', color: '#4a6572', builtin: true },
    { id: 'other_inc', type: 'income', name: copy.defaultIncome.other_inc, icon: 'briefcase', color: '#6b705c', builtin: true }
  ];
}

function buildSampleEntries(langCode, currency) {
  const copy = UI[langCode] || UI.en;
  const n = copy.sampleNotes;
  const scale = currency === 'TWD' ? 1 : currency === 'JPY' ? 4.5 : currency === 'CNY' ? 0.22 : currency === 'HKD' ? 0.25 : 0.032;
  const amt = base => {
    const raw = base * scale;
    return CURRENCIES[currency].decimals === 0 ? Math.max(10, Math.round(raw / 5) * 5) : roundMoney(Math.max(1, raw));
  };
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const ym = offset => {
    const d = new Date(y, m - 1 + offset, 1);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1);
  };
  const dayCap = (monthKey, day) => {
    const [yy, mm] = monthKey.split('-').map(Number);
    const maxD = new Date(yy, mm, 0).getDate();
    return monthKey + '-' + pad2(Math.min(day, Math.max(1, maxD)));
  };
  const curDay = now.getDate();
  const cYm = ym(0);
  const rows = [
    { id: 'smp_c1', type: 'income', amount: amt(52000), categoryId: 'salary', date: dayCap(cYm, Math.min(curDay, 5)), note: n.salary },
    { id: 'smp_c2', type: 'expense', amount: amt(14500), categoryId: 'home', date: dayCap(cYm, Math.min(curDay, 6)), note: n.rent },
    { id: 'smp_c3', type: 'expense', amount: amt(1200), categoryId: 'transit', date: dayCap(cYm, Math.max(1, curDay - 4)), note: n.mrt },
    { id: 'smp_c4', type: 'expense', amount: amt(680), categoryId: 'daily', date: dayCap(cYm, Math.max(1, curDay - 3)), note: n.groceries },
    { id: 'smp_c5', type: 'expense', amount: amt(145), categoryId: 'coffee', date: dayCap(cYm, Math.max(1, curDay - 2)), note: n.latte },
    { id: 'smp_c6', type: 'expense', amount: amt(320), categoryId: 'health', date: dayCap(cYm, Math.max(1, curDay - 2)), note: n.pharmacy },
    { id: 'smp_c7', type: 'expense', amount: amt(165), categoryId: 'food', date: dayCap(cYm, Math.max(1, curDay - 1)), note: n.bento },
    { id: 'smp_c8', type: 'income', amount: amt(2400), categoryId: 'invest', date: dayCap(cYm, curDay), note: n.dividend },
    { id: 'smp_c9', type: 'expense', amount: amt(240), categoryId: 'food', date: dayCap(cYm, curDay), note: n.dinner },
    { id: 'smp_p1', type: 'income', amount: amt(52000), categoryId: 'salary', date: dayCap(ym(-1), 5), note: n.salary },
    { id: 'smp_p2', type: 'expense', amount: amt(14500), categoryId: 'home', date: dayCap(ym(-1), 6), note: n.rent },
    { id: 'smp_p3', type: 'expense', amount: amt(7800), categoryId: 'food', date: dayCap(ym(-1), 15), note: n.dinner },
    { id: 'smp_p4', type: 'expense', amount: amt(3400), categoryId: 'shopping', date: dayCap(ym(-1), 21), note: n.shoes },
    { id: 'smp_p5', type: 'expense', amount: amt(1850), categoryId: 'daily', date: dayCap(ym(-1), 25), note: n.utilities },
    { id: 'smp_p6', type: 'income', amount: amt(52000), categoryId: 'salary', date: dayCap(ym(-2), 5), note: n.salary },
    { id: 'smp_p7', type: 'income', amount: amt(8000), categoryId: 'bonus', date: dayCap(ym(-2), 18), note: n.bonus },
    { id: 'smp_p8', type: 'expense', amount: amt(14500), categoryId: 'home', date: dayCap(ym(-2), 6), note: n.rent },
    { id: 'smp_p9', type: 'expense', amount: amt(12400), categoryId: 'food', date: dayCap(ym(-2), 19), note: n.groceries },
    { id: 'smp_p10', type: 'expense', amount: amt(2600), categoryId: 'transit', date: dayCap(ym(-2), 23), note: n.taxi },
    { id: 'smp_p11', type: 'income', amount: amt(52000), categoryId: 'salary', date: dayCap(ym(-3), 5), note: n.salary },
    { id: 'smp_p12', type: 'expense', amount: amt(14500), categoryId: 'home', date: dayCap(ym(-3), 6), note: n.rent },
    { id: 'smp_p13', type: 'expense', amount: amt(9200), categoryId: 'food', date: dayCap(ym(-3), 12), note: n.bento },
    { id: 'smp_p14', type: 'expense', amount: amt(4500), categoryId: 'shopping', date: dayCap(ym(-3), 24), note: n.groceries }
  ];
  return rows.map(r => ({ ...r, createdAt: Date.now(), sample: true }));
}

function sanitizeCategory(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const id = typeof raw.id === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(raw.id) ? raw.id : '';
  const type = raw.type === 'income' ? 'income' : raw.type === 'expense' ? 'expense' : '';
  const name = typeof raw.name === 'string' ? raw.name.trim().slice(0, 20) : '';
  const icon = ICON_PATHS[raw.icon] ? raw.icon : 'tag';
  const color = typeof raw.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw.color) ? raw.color : PALETTE[0];
  if (!id || !type || !name) return null;
  return { id, type, name, icon, color, builtin: Boolean(raw.builtin) };
}

function sanitizeEntry(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const id = typeof raw.id === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(raw.id) ? raw.id : safeId('ent');
  const type = raw.type === 'income' ? 'income' : raw.type === 'expense' ? 'expense' : '';
  const amount = parseAmount(raw.amount);
  const categoryId = typeof raw.categoryId === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(raw.categoryId) ? raw.categoryId : (type === 'income' ? 'other_inc' : 'other_exp');
  const date = validDate(raw.date) ? raw.date : '';
  const note = typeof raw.note === 'string' ? raw.note.trim().slice(0, 80) : '';
  const createdAt = Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now();
  if (!type || amount === null || !date) return null;
  const sample = /^smp_(?:c[1-9]|p(?:[1-9]|1[0-4]))$/.test(id) && raw.sample !== false;
  return { id, type, amount, categoryId, date, note, createdAt, sample };
}

function normalizeState(raw, langCode) {
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.entries)) return null;
  const currency = CURRENCIES[raw.currency] ? raw.currency : defaultCurrencyForLang(langCode);
  const cats = Array.isArray(raw.categories) ? raw.categories.map(sanitizeCategory).filter(Boolean) : [];
  const hasExpOther = cats.some(c => c.id === 'other_exp' && c.type === 'expense');
  const hasIncOther = cats.some(c => c.id === 'other_inc' && c.type === 'income');
  const mergedCats = cats.length ? cats : buildDefaultCategories(langCode);
  if (!hasExpOther && cats.length) {
    mergedCats.push({ id: 'other_exp', type: 'expense', name: (UI[langCode] || UI.en).otherName, icon: 'tag', color: '#6f7368', builtin: true });
  }
  if (!hasIncOther && cats.length) {
    mergedCats.push({ id: 'other_inc', type: 'income', name: (UI[langCode] || UI.en).otherName, icon: 'briefcase', color: '#6b705c', builtin: true });
  }
  const seen = new Set();
  const entries = [];
  for (const row of raw.entries) {
    const clean = sanitizeEntry(row);
    if (!clean || seen.has(clean.id)) continue;
    seen.add(clean.id);
    entries.push(clean);
  }
  return {
    schemaVersion: SCHEMA_VERSION,
    currency,
    isSample: entries.some(row => row.sample),
    clearId: typeof raw.clearId === 'string' ? raw.clearId : '',
    categories: mergedCats,
    entries
  };
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(LANG_KEY)); } catch {}

function loadState() {
  const langCode = currentLang();
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const clean = normalizeState(parsed, langCode);
      if (clean) return clean;
    }
  } catch {}
  const currency = defaultCurrencyForLang(langCode);
  return {
    schemaVersion: SCHEMA_VERSION,
    currency,
    isSample: true,
    clearId: '',
    categories: buildDefaultCategories(langCode),
    entries: buildSampleEntries(langCode, currency)
  };
}

let state = loadState();
let selectedMonth = monthStr();
let activeTab = 'ledger';
let entryType = 'expense';
let selectedCategoryId = 'food';
let breakdownType = 'expense';
let manageCatType = 'expense';
let editingEntryId = null;
let editingCatId = null;
let editEntryType = 'expense';
let catEditType = 'expense';
let catEditIcon = 'tag';
let catEditColor = PALETTE[0];
let activeTrendMonth = selectedMonth;
let pendingConfirm = null;
let deferredInstallPrompt = null;
let toastTimer = 0;
let undoHandler = null;

const snapshot = data => normalizeState(data, currentLang());
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
let baseline = snapshot(state);
let writing = false;

function readLedger() {
  const raw = localStorage.getItem(DATA_KEY);
  if (!raw) return snapshot(baseline);
  try { return snapshot(JSON.parse(raw)) || snapshot(baseline); }
  catch { return snapshot(baseline); }
}

// Apply only this tab's changed IDs. A concurrent edit to the same ID
// cancels the operation, including any associated category changes.
function mergeRows(before, proposed, current) {
  const old = new Map(before.map(row => [row.id, row]));
  const next = new Map(proposed.map(row => [row.id, row]));
  const result = new Map(current.map(row => [row.id, row]));
  for (const id of new Set([...old.keys(), ...next.keys()])) {
    if (same(old.get(id), next.get(id))) continue;
    if (!same(old.get(id), result.get(id))) return null;
    if (next.has(id)) result.set(id, next.get(id));
    else result.delete(id);
  }
  return [...result.values()];
}

function mergeLedger(latest, proposed, action) {
  if (action === 'replace') {
    if (!same(latest, baseline)) return null;
    return { ...proposed, clearId: safeId('clear') };
  }
  if (action === 'undo' && latest.clearId !== baseline.clearId) return null;
  if (latest.currency !== baseline.currency && latest.currency !== proposed.currency) return null;
  const entries = mergeRows(baseline.entries, proposed.entries, latest.entries);
  const categories = mergeRows(baseline.categories, proposed.categories, latest.categories);
  if (!entries || !categories) return null;
  const ids = new Set(categories.map(c => c.id));
  if (entries.some(e => !ids.has(e.categoryId) && baseline.categories.some(c => c.id === e.categoryId))) return null;
  return snapshot({ ...latest, currency: proposed.currency, entries, categories });
}

async function saveState(action = 'change') {
  if (writing) return false;
  writing = true;
  const proposed = snapshot(state);
  const commit = () => {
    const latest = readLedger();
    const merged = mergeLedger(latest, proposed, action);
    if (!merged) {
      state = latest;
      baseline = snapshot(latest);
      renderAll();
      if (el('editDialog').open) {
        el('editError').textContent = ui().conflict;
        el('editError').hidden = false;
        editingEntryId = null;
      }
      showToast(ui().conflict, 5000);
      return false;
    }
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(merged));
    } catch {
      state = snapshot(baseline);
      renderAll();
      showToast(ui().errStorageFull, 3500);
      return false;
    }
    state = merged;
    baseline = snapshot(merged);
    return true;
  };
  try {
    if (!navigator.locks) return commit();
    return await navigator.locks.request(DATA_KEY, async () => {
      // Storage notifications arrive on a separate queue in other renderers.
      // Keep the write inside the lock through the end of this task.
      const saved = commit();
      if (saved) await new Promise(resolve => setTimeout(resolve, 25));
      return saved;
    });
  } catch {
    state = snapshot(baseline);
    renderAll();
    showToast(ui().errStorageFull, 3500);
    return false;
  } finally {
    writing = false;
  }
}

function syncLedger() {
  if (writing || el('editDialog').open || el('catDialog').open || el('confirmDialog').open || undoHandler) return;
  let saved;
  try { saved = readLedger(); } catch { return; }
  if (same(saved, baseline)) return;
  state = saved;
  baseline = snapshot(saved);
  renderAll();
}

window.addEventListener('storage', event => {
  if (event.key === DATA_KEY || event.key === null) syncLedger();
});
window.addEventListener('pageshow', syncLedger);
for (const id of ['editDialog', 'catDialog']) el(id).addEventListener('close', syncLedger);

function hasUnsavedDraft() {
  const amt = (el('amountInput')?.value || '').trim();
  const editOpen = el('editDialog')?.open;
  const catOpen = el('catDialog')?.open;
  return Boolean(amt || editOpen || catOpen);
}
window.hasUnsavedDraft = hasUnsavedDraft;

function formatMoney(amount, withSign = false, signType = '') {
  const cfg = CURRENCIES[state.currency] || CURRENCIES.USD;
  const abs = Math.abs(Number(amount) || 0);
  const num = abs.toLocaleString(currentLang(), {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals
  });
  let prefix = '';
  if (withSign && abs > 0) {
    prefix = signType === 'income' ? '+' : '−';
  } else if (Number(amount) < 0) {
    prefix = '−';
  }
  return prefix + cfg.symbol + num;
}

function formatMonthLabel(ym) {
  const [y, m] = ym.split('-').map(Number);
  try {
    return new Intl.DateTimeFormat(currentLang(), { year: 'numeric', month: 'short' }).format(new Date(y, m - 1, 1));
  } catch {
    return ym;
  }
}

function formatDayLabel(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  try {
    return new Intl.DateTimeFormat(currentLang(), { month: 'short', day: 'numeric', weekday: 'short' }).format(new Date(y, m - 1, d));
  } catch {
    return dateStr;
  }
}

function categoryDisplayName(cat) {
  if (cat && cat.builtin) {
    const copy = ui();
    if (cat.type === 'expense' && copy.defaultExpense[cat.id]) return copy.defaultExpense[cat.id];
    if (cat.type === 'income' && copy.defaultIncome[cat.id]) return copy.defaultIncome[cat.id];
  }
  return cat ? cat.name : ui().otherName;
}

function getCategory(id, fallbackType = 'expense') {
  const found = state.categories.find(c => c.id === id) ||
    state.categories.find(c => c.id === (fallbackType === 'income' ? 'other_inc' : 'other_exp'));
  if (found) return { ...found, name: categoryDisplayName(found) };
  return { id: fallbackType === 'income' ? 'other_inc' : 'other_exp', type: fallbackType, name: ui().otherName, icon: 'tag', color: '#6f7368' };
}

function showToast(message, durationMs = 2000, onUndo = null) {
  const toast = el('toast');
  const textNode = el('toastText');
  const undoBtn = el('toastUndo');
  if (!toast || !textNode || !undoBtn) return;
  clearTimeout(toastTimer);
  undoHandler = onUndo;
  textNode.textContent = String(message ?? '');
  undoBtn.textContent = ui().undo;
  undoBtn.hidden = !onUndo;
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(hideToast, durationMs);
}

function hideToast() {
  const toast = el('toast');
  if (!toast) return;
  clearTimeout(toastTimer);
  undoHandler = null;
  queueMicrotask(syncLedger);
  toast.classList.remove('show');
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
}

function translate() {
  const code = currentLang();
  const base = messages[code] || messages.en;
  const copy = ui();
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  const displayName = base.appName || copy.appTitle;
  document.title = displayName;
  el('appTitle').textContent = displayName;
  el('version').textContent = RELEASE + ' · ' + BETA_TAG;
  const activeVer = el('activeVersion');
  if (activeVer) activeVer.textContent = RELEASE + ' · ' + BETA_TAG;

  const langSel = el('language');
  if (langSel.options.length > 0) {
    langSel.options[0].textContent = base.auto;
    langSel.value = choice || 'auto';
  }
  el('language').setAttribute('aria-label', base.language);
  el('help').setAttribute('aria-label', base.help);
  el('close').setAttribute('aria-label', base.close);
  el('editClose').setAttribute('aria-label', base.close);
  el('catClose').setAttribute('aria-label', base.close);
  el('confirmClose').setAttribute('aria-label', base.close);

  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (base[key]) node.textContent = base[key];
  }

  const fb = el('feedback');
  if (fb) {
    const params = new URLSearchParams({ app: APP_ID, v: RELEASE, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }

  el('lblBalance').textContent = copy.balance;
  el('lblExpenseSum').textContent = copy.expense;
  el('lblIncomeSum').textContent = copy.income;
  el('typeExpense').textContent = copy.expense;
  el('typeIncome').textContent = copy.income;
  el('lblAmount').textContent = copy.amount;
  el('lblCategory').textContent = copy.category;
  el('lblNewCatBtn').textContent = copy.customBtn;
  el('lblDate').textContent = copy.date;
  el('lblNote').textContent = copy.note;
  el('noteInput').placeholder = copy.notePlaceholder;
  el('submitEntry').textContent = copy.addEntry;
  el('tabLedger').textContent = copy.tabLedger;
  el('tabTrends').textContent = copy.tabTrends;
  el('tabManage').textContent = copy.tabManage;
  el('sampleBannerText').textContent = copy.sampleBanner;
  el('clearSampleBtn').textContent = copy.startFresh;
  el('searchInput').placeholder = copy.searchPlaceholder;
  el('lblSearch').textContent = copy.searchPlaceholder;
  el('lblFilterCat').textContent = copy.category;
  el('lblTrendTitle').textContent = copy.trendTitle;
  el('lblLegIncome').textContent = copy.income;
  el('lblLegExpense').textContent = copy.expense;
  el('lblLegNet').textContent = copy.net;
  el('lblBreakTitle').textContent = copy.breakdownTitle;
  el('breakExpense').textContent = copy.expense;
  el('breakIncome').textContent = copy.income;
  el('lblCatMgrTitle').textContent = copy.catMgrTitle;
  el('manageAddCat').textContent = copy.newCategoryBtn;
  el('mgrCatExpense').textContent = copy.expense;
  el('mgrCatIncome').textContent = copy.income;
  el('lblBackupTitle').textContent = copy.backupTitle;
  el('lblBackupHint').textContent = copy.backupHint;
  el('lblExportJson').textContent = copy.exportJson;
  el('lblImportJson').textContent = copy.importJson;
  el('lblExportCsvMonth').textContent = copy.exportCsvMonth;
  el('lblExportCsvAll').textContent = copy.exportCsvAll;
  el('loadSampleBtn').textContent = copy.loadSample;
  el('clearAllBtn').textContent = copy.clearAll;
  el('lblShareTool').textContent = copy.shareTool;
  el('shareHint').textContent = copy.shareHint;
  el('lblCurrencyPref').textContent = copy.currencyPref;
  el('lblGuideTitle').textContent = copy.guideTitle;
  el('lblGuideP1').textContent = copy.guideP1;
  el('lblGuideP2').textContent = copy.guideP2;
  el('lblGuideP3').textContent = copy.guideP3;
  const multiEl = el('lblMultiInstall');
  if (multiEl) multiEl.textContent = copy.multiInstall;
  const pwaBtn = el('pwaInstallBtn');
  if (pwaBtn) pwaBtn.textContent = copy.pwaInstall;
  el('editDialogTitle').textContent = copy.editTitle;
  el('editTypeExpense').textContent = copy.expense;
  el('editTypeIncome').textContent = copy.income;
  el('lblEditAmount').textContent = copy.amount;
  el('lblEditCategory').textContent = copy.category;
  el('lblEditDate').textContent = copy.date;
  el('lblEditNote').textContent = copy.note;
  el('editSaveBtn').textContent = copy.saveChanges;
  el('editDeleteBtn').textContent = copy.deleteBtn;
  el('catTypeExpense').textContent = copy.expense;
  el('catTypeIncome').textContent = copy.income;
  el('lblCatName').textContent = copy.catNameLabel;
  el('lblCatIcon').textContent = copy.catIconLabel;
  el('lblCatColor').textContent = copy.catColorLabel;
  el('catSaveBtn').textContent = copy.saveCategory;
  el('catDeleteBtn').textContent = copy.deleteBtn;
  el('confirmCancel').textContent = copy.cancel;
  el('errorReload').textContent = copy.reloadBtn;
  el('prevMonth').setAttribute('aria-label', copy.prevMonth);
  el('nextMonth').setAttribute('aria-label', copy.nextMonth);
  el('currentMonthBtn').setAttribute('title', copy.jumpToday);

  renderAll();
}

function renderSummary() {
  el('storageNotice').hidden = Boolean(navigator.locks);
  el('storageNotice').textContent = ui().singleTab;
  el('currencyPrefix').textContent = (CURRENCIES[state.currency] || CURRENCIES.USD).symbol;
  el('currencySelect').value = state.currency;
  el('currentMonthBtn').textContent = formatMonthLabel(selectedMonth);
  const monthRows = state.entries.filter(e => e.date.startsWith(selectedMonth));
  let exp = 0;
  let inc = 0;
  for (const r of monthRows) {
    if (r.type === 'income') inc += r.amount;
    else exp += r.amount;
  }
  exp = roundMoney(exp);
  inc = roundMoney(inc);
  const bal = roundMoney(inc - exp);
  el('sumBalance').textContent = formatMoney(bal);
  el('sumExpense').textContent = formatMoney(exp);
  el('sumIncome').textContent = formatMoney(inc);
  el('sampleBanner').hidden = !state.isSample || state.entries.length === 0;
}

function renderCategoryPicker() {
  const grid = el('categoryGrid');
  grid.replaceChildren();
  const list = state.categories.filter(c => c.type === entryType);
  if (!list.some(c => c.id === selectedCategoryId)) {
    selectedCategoryId = list[0]?.id || (entryType === 'income' ? 'other_inc' : 'other_exp');
  }
  for (const cat of list) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cat-chip' + (cat.id === selectedCategoryId ? ' active' : '');
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', String(cat.id === selectedCategoryId));
    btn.style.setProperty('--cat-color', cat.color);
    const icon = makeSvg(cat.icon, 18);
    icon.style.color = cat.color;
    const span = document.createElement('span');
    span.textContent = categoryDisplayName(cat);
    btn.append(icon, span);
    btn.onclick = () => {
      selectedCategoryId = cat.id;
      renderCategoryPicker();
    };
    grid.appendChild(btn);
  }
}

function renderFilterOptions() {
  const sel = el('filterCategory');
  const prev = sel.value || 'all';
  sel.replaceChildren();
  sel.add(new Option(ui().allCategories, 'all'));
  for (const cat of state.categories) {
    sel.add(new Option((cat.type === 'income' ? '+ ' : '− ') + categoryDisplayName(cat), cat.id));
  }
  sel.value = [...sel.options].some(o => o.value === prev) ? prev : 'all';
}

function renderLedger() {
  const listEl = el('ledgerList');
  listEl.replaceChildren();
  const q = (el('searchInput').value || '').trim().toLowerCase();
  const filterCat = el('filterCategory').value || 'all';
  const rows = state.entries
    .filter(e => e.date.startsWith(selectedMonth))
    .filter(e => filterCat === 'all' || e.categoryId === filterCat)
    .filter(e => {
      if (!q) return true;
      const catName = getCategory(e.categoryId, e.type).name.toLowerCase();
      return (e.note || '').toLowerCase().includes(q) || catName.includes(q);
    })
    .sort((a, b) => (b.date.localeCompare(a.date)) || (b.createdAt - a.createdAt));

  if (!rows.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = (q || filterCat !== 'all') ? ui().emptyFilter : ui().emptyMonth;
    listEl.appendChild(empty);
    return;
  }

  const groups = new Map();
  for (const r of rows) {
    if (!groups.has(r.date)) groups.set(r.date, []);
    groups.get(r.date).push(r);
  }

  for (const [dateStr, items] of groups.entries()) {
    const group = document.createElement('div');
    group.className = 'day-group';
    const header = document.createElement('div');
    header.className = 'day-header';
    const dTitle = document.createElement('strong');
    dTitle.textContent = formatDayLabel(dateStr);
    const net = roundMoney(items.reduce((acc, it) => acc + (it.type === 'income' ? it.amount : -it.amount), 0));
    const sub = document.createElement('span');
    sub.className = 'day-sub';
    sub.dir = 'ltr';
    sub.textContent = net === 0 ? formatMoney(0) : formatMoney(net, true, net > 0 ? 'income' : 'expense');
    header.append(dTitle, sub);
    group.appendChild(header);

    for (const item of items) {
      const cat = getCategory(item.categoryId, item.type);
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'entry-row';
      row.onclick = () => openEditDialog(item.id);

      const iconWrap = document.createElement('span');
      iconWrap.className = 'entry-icon';
      iconWrap.style.background = cat.color;
      iconWrap.appendChild(makeSvg(cat.icon, 17));

      const meta = document.createElement('span');
      meta.className = 'entry-meta';
      const title = document.createElement('span');
      title.className = 'entry-cat';
      title.textContent = cat.name;
      meta.appendChild(title);
      if (item.note) {
        const note = document.createElement('span');
        note.className = 'entry-note';
        note.textContent = item.note;
        meta.appendChild(note);
      }

      const amt = document.createElement('span');
      amt.className = 'entry-amount ' + item.type;
      amt.dir = 'ltr';
      amt.textContent = formatMoney(item.amount, true, item.type);

      row.append(iconWrap, meta, amt);
      group.appendChild(row);
    }
    listEl.appendChild(group);
  }
}

function renderTrends() {
  const chartBox = el('trendChart');
  const detailBox = el('trendDetail');
  chartBox.replaceChildren();
  const months = [];
  for (let i = -5; i <= 0; i++) months.push(shiftMonth(selectedMonth, i));
  const series = months.map(ym => {
    let inc = 0;
    let exp = 0;
    for (const e of state.entries) {
      if (!e.date.startsWith(ym)) continue;
      if (e.type === 'income') inc += e.amount;
      else exp += e.amount;
    }
    return { ym, inc: roundMoney(inc), exp: roundMoney(exp), net: roundMoney(inc - exp) };
  });
  if (!months.includes(activeTrendMonth)) activeTrendMonth = selectedMonth;

  const showDetail = item => {
    const copy = ui();
    detailBox.textContent = `${formatMonthLabel(item.ym)} · ${copy.income} ${formatMoney(item.inc)} · ${copy.expense} ${formatMoney(item.exp)} · ${copy.net} ${formatMoney(item.net)}`;
  };
  showDetail(series.find(s => s.ym === activeTrendMonth) || series[series.length - 1]);

  const W = 540, H = 200;
  const padL = 16, padR = 16, padT = 18, padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxVal = Math.max(100, ...series.flatMap(s => [s.inc, s.exp, Math.abs(s.net)]));
  const stepX = plotW / series.length;
  const barW = Math.min(20, stepX * 0.28);

  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', ui().trendTitle);

  for (let g = 0; g <= 3; g++) {
    const y = padT + (plotH * g) / 3;
    const line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', String(padL));
    line.setAttribute('x2', String(W - padR));
    line.setAttribute('y1', String(y));
    line.setAttribute('y2', String(y));
    line.setAttribute('stroke', g === 3 ? '#c8c7b8' : '#e9e8de');
    line.setAttribute('stroke-width', '1');
    svg.appendChild(line);
  }

  const netPoints = [];
  series.forEach((s, idx) => {
    const cx = padL + stepX * idx + stepX / 2;
    const incH = (s.inc / maxVal) * plotH;
    const expH = (s.exp / maxVal) * plotH;
    const baseLine = padT + plotH;

    const hit = document.createElementNS(ns, 'g');
    hit.setAttribute('class', 'trend-bar-btn');
    hit.setAttribute('tabindex', '0');
    hit.setAttribute('role', 'button');
    hit.setAttribute('aria-label', formatMonthLabel(s.ym));
    if (s.ym === activeTrendMonth) {
      const hl = document.createElementNS(ns, 'rect');
      hl.setAttribute('x', String(cx - stepX * 0.44));
      hl.setAttribute('y', String(padT - 6));
      hl.setAttribute('width', String(stepX * 0.88));
      hl.setAttribute('height', String(plotH + 30));
      hl.setAttribute('rx', '8');
      hl.setAttribute('fill', '#f0eee4');
      hit.appendChild(hl);
    }

    const rInc = document.createElementNS(ns, 'rect');
    rInc.setAttribute('x', String(cx - barW - 2));
    rInc.setAttribute('y', String(baseLine - incH));
    rInc.setAttribute('width', String(barW));
    rInc.setAttribute('height', String(Math.max(incH, s.inc > 0 ? 3 : 0)));
    rInc.setAttribute('rx', '3');
    rInc.setAttribute('fill', '#2c664a');
    hit.appendChild(rInc);

    const rExp = document.createElementNS(ns, 'rect');
    rExp.setAttribute('x', String(cx + 2));
    rExp.setAttribute('y', String(baseLine - expH));
    rExp.setAttribute('width', String(barW));
    rExp.setAttribute('height', String(Math.max(expH, s.exp > 0 ? 3 : 0)));
    rExp.setAttribute('rx', '3');
    rExp.setAttribute('fill', '#9c4237');
    hit.appendChild(rExp);

    const lbl = document.createElementNS(ns, 'text');
    lbl.setAttribute('x', String(cx));
    lbl.setAttribute('y', String(H - 12));
    lbl.setAttribute('text-anchor', 'middle');
    lbl.setAttribute('font-size', '12');
    lbl.setAttribute('fill', s.ym === activeTrendMonth ? '#2c382f' : '#5c665d');
    lbl.setAttribute('font-weight', s.ym === activeTrendMonth ? '700' : '400');
    lbl.textContent = s.ym.slice(5) + '月';
    if (currentLang() !== 'zh-TW' && currentLang() !== 'zh-CN' && currentLang() !== 'ja') {
      lbl.textContent = s.ym.slice(2);
    }
    hit.appendChild(lbl);

    const selectItem = () => {
      activeTrendMonth = s.ym;
      showDetail(s);
      renderTrends();
    };
    hit.addEventListener('click', selectItem);
    hit.addEventListener('keydown', ev => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        selectItem();
      }
    });
    svg.appendChild(hit);

    const netY = baseLine - ((Math.max(0, s.net)) / maxVal) * plotH;
    netPoints.push([cx, netY]);
  });

  if (netPoints.length > 1) {
    const poly = document.createElementNS(ns, 'polyline');
    poly.setAttribute('fill', 'none');
    poly.setAttribute('stroke', '#2c382f');
    poly.setAttribute('stroke-width', '2');
    poly.setAttribute('stroke-linejoin', 'round');
    poly.setAttribute('stroke-linecap', 'round');
    poly.setAttribute('points', netPoints.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' '));
    poly.style.pointerEvents = 'none';
    svg.appendChild(poly);
    for (const [nx, ny] of netPoints) {
      const c = document.createElementNS(ns, 'circle');
      c.setAttribute('cx', String(nx));
      c.setAttribute('cy', String(ny));
      c.setAttribute('r', '3.5');
      c.setAttribute('fill', '#fffef9');
      c.setAttribute('stroke', '#2c382f');
      c.setAttribute('stroke-width', '2');
      c.style.pointerEvents = 'none';
      svg.appendChild(c);
    }
  }
  chartBox.appendChild(svg);

  renderBreakdown();
}

function renderBreakdown() {
  const box = el('breakdownBody');
  box.replaceChildren();
  const rows = state.entries.filter(e => e.date.startsWith(selectedMonth) && e.type === breakdownType);
  const totals = new Map();
  let total = 0;
  for (const r of rows) {
    total += r.amount;
    totals.set(r.categoryId, roundMoney((totals.get(r.categoryId) || 0) + r.amount));
  }
  total = roundMoney(total);
  if (!total) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = ui().noDataChart;
    box.appendChild(empty);
    return;
  }

  const ranked = [...totals.entries()]
    .map(([id, sum]) => ({ cat: getCategory(id, breakdownType), sum, pct: sum / total }))
    .sort((a, b) => b.sum - a.sum);

  const donutWrap = document.createElement('div');
  donutWrap.className = 'donut-wrap';
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 120 120');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', ui().breakdownTitle);
  const radius = 42;
  const circ = 2 * Math.PI * radius;
  let offset = 0;
  for (const item of ranked) {
    const seg = Math.max(0, item.pct * circ);
    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', '60');
    circle.setAttribute('cy', '60');
    circle.setAttribute('r', String(radius));
    circle.setAttribute('fill', 'none');
    circle.setAttribute('stroke', item.cat.color);
    circle.setAttribute('stroke-width', '18');
    circle.setAttribute('stroke-dasharray', `${seg.toFixed(2)} ${(circ - seg).toFixed(2)}`);
    circle.setAttribute('stroke-dashoffset', String((-offset).toFixed(2)));
    circle.setAttribute('transform', 'rotate(-90 60 60)');
    svg.appendChild(circle);
    offset += seg;
  }
  const centerTxt = document.createElementNS(ns, 'text');
  centerTxt.setAttribute('x', '60');
  centerTxt.setAttribute('y', '58');
  centerTxt.setAttribute('text-anchor', 'middle');
  centerTxt.setAttribute('font-size', '9');
  centerTxt.setAttribute('fill', '#5c665d');
  centerTxt.textContent = breakdownType === 'income' ? ui().income : ui().expense;
  const centerVal = document.createElementNS(ns, 'text');
  centerVal.setAttribute('x', '60');
  centerVal.setAttribute('y', '72');
  centerVal.setAttribute('text-anchor', 'middle');
  centerVal.setAttribute('font-size', '11');
  centerVal.setAttribute('font-weight', '700');
  centerVal.setAttribute('fill', '#2c382f');
  centerVal.textContent = formatMoney(total);
  svg.append(centerTxt, centerVal);
  donutWrap.appendChild(svg);

  const ul = document.createElement('ul');
  ul.className = 'share-list';
  for (const item of ranked) {
    const li = document.createElement('li');
    li.className = 'share-item';
    const top = document.createElement('div');
    top.className = 'share-top';
    const nameWrap = document.createElement('span');
    nameWrap.className = 'share-name';
    const sw = document.createElement('span');
    sw.className = 'share-swatch';
    sw.style.background = item.cat.color;
    const label = document.createElement('span');
    label.textContent = item.cat.name;
    nameWrap.append(sw, label);

    const nums = document.createElement('span');
    nums.className = 'share-nums';
    nums.dir = 'ltr';
    const pct = document.createElement('small');
    pct.textContent = Math.round(item.pct * 100) + '%';
    nums.append(document.createTextNode(formatMoney(item.sum)), pct);

    top.append(nameWrap, nums);
    const track = document.createElement('div');
    track.className = 'share-track';
    const fill = document.createElement('div');
    fill.className = 'share-fill';
    fill.style.width = Math.max(3, item.pct * 100).toFixed(1) + '%';
    fill.style.background = item.cat.color;
    track.appendChild(fill);
    li.append(top, track);
    ul.appendChild(li);
  }
  box.append(donutWrap, ul);
}

function renderManageCategories() {
  const ul = el('manageCatList');
  ul.replaceChildren();
  const list = state.categories.filter(c => c.type === manageCatType);
  for (const cat of list) {
    const li = document.createElement('li');
    li.className = 'manage-cat-item';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'manage-cat-btn';
    const badge = document.createElement('span');
    badge.className = 'cat-badge';
    badge.style.background = cat.color;
    badge.appendChild(makeSvg(cat.icon, 15));
    const name = document.createElement('span');
    name.textContent = categoryDisplayName(cat);
    btn.append(badge, name);
    btn.onclick = () => openCatDialog(cat.id, cat.type);
    li.appendChild(btn);
    ul.appendChild(li);
  }
}

function renderAll() {
  renderSummary();
  renderCategoryPicker();
  renderFilterOptions();
  renderLedger();
  if (activeTab === 'trends') renderTrends();
  renderManageCategories();
}

function switchTab(tab) {
  activeTab = tab;
  const map = {
    ledger: ['tabLedger', 'panelLedger'],
    trends: ['tabTrends', 'panelTrends'],
    manage: ['tabManage', 'panelManage']
  };
  for (const [k, [btnId, panelId]] of Object.entries(map)) {
    const active = k === tab;
    el(btnId).classList.toggle('active', active);
    el(btnId).setAttribute('aria-selected', String(active));
    el(panelId).hidden = !active;
  }
  if (tab === 'trends') renderTrends();
}

function setEntryType(type) {
  entryType = type;
  el('typeExpense').classList.toggle('active', type === 'expense');
  el('typeExpense').setAttribute('aria-pressed', String(type === 'expense'));
  el('typeIncome').classList.toggle('active', type === 'income');
  el('typeIncome').setAttribute('aria-pressed', String(type === 'income'));
  renderCategoryPicker();
}

function openEditDialog(entryId) {
  const entry = state.entries.find(e => e.id === entryId);
  if (!entry) return;
  editingEntryId = entryId;
  editEntryType = entry.type;
  el('editError').hidden = true;
  el('editAmount').value = String(entry.amount);
  el('editDate').value = entry.date;
  el('editNote').value = entry.note || '';
  syncEditTypeButtons();
  el('editCategory').value = entry.categoryId;
  el('editDialog').showModal();
}

function syncEditTypeButtons() {
  el('editTypeExpense').classList.toggle('active', editEntryType === 'expense');
  el('editTypeExpense').setAttribute('aria-pressed', String(editEntryType === 'expense'));
  el('editTypeIncome').classList.toggle('active', editEntryType === 'income');
  el('editTypeIncome').setAttribute('aria-pressed', String(editEntryType === 'income'));
  const sel = el('editCategory');
  const prev = sel.value;
  sel.replaceChildren();
  const list = state.categories.filter(c => c.type === editEntryType);
  for (const cat of list) sel.add(new Option(categoryDisplayName(cat), cat.id));
  if ([...sel.options].some(o => o.value === prev)) sel.value = prev;
}

function renderCatIconChoices() {
  const grid = el('catIconChoices');
  grid.replaceChildren();
  for (const key of ICON_KEYS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'icon-choice-btn' + (catEditIcon === key ? ' active' : '');
    btn.setAttribute('aria-label', key);
    btn.setAttribute('aria-pressed', String(catEditIcon === key));
    btn.appendChild(makeSvg(key, 18));
    btn.onclick = () => {
      catEditIcon = key;
      renderCatIconChoices();
    };
    grid.appendChild(btn);
  }
}

function renderCatColorChoices() {
  const row = el('catColorChoices');
  row.replaceChildren();
  for (const hex of PALETTE) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'color-swatch' + (catEditColor === hex ? ' active' : '');
    btn.setAttribute('aria-label', hex);
    btn.setAttribute('aria-pressed', String(catEditColor === hex));
    const dot = document.createElement('span');
    dot.style.background = hex;
    btn.appendChild(dot);
    btn.onclick = () => {
      catEditColor = hex;
      renderCatColorChoices();
    };
    row.appendChild(btn);
  }
}

function openCatDialog(catId = null, defaultType = 'expense') {
  editingCatId = catId;
  const existing = catId ? state.categories.find(c => c.id === catId) : null;
  catEditType = existing ? existing.type : defaultType;
  catEditIcon = existing ? existing.icon : 'tag';
  catEditColor = existing ? existing.color : PALETTE[0];
  el('catDialogTitle').textContent = existing ? ui().editCatTitle : ui().newCatTitle;
  el('catNameInput').value = existing ? categoryDisplayName(existing) : '';
  el('catError').hidden = true;
  el('catTypeExpense').classList.toggle('active', catEditType === 'expense');
  el('catTypeIncome').classList.toggle('active', catEditType === 'income');
  el('catTypeExpense').disabled = Boolean(existing);
  el('catTypeIncome').disabled = Boolean(existing);
  el('catDeleteBtn').hidden = !existing || existing.id === 'other_exp' || existing.id === 'other_inc';
  renderCatIconChoices();
  renderCatColorChoices();
  el('catDialog').showModal();
}

function openConfirm({ title, body, primaryLabel, secondaryLabel = '', onPrimary, onSecondary = null }) {
  el('confirmTitle').textContent = title;
  el('confirmBody').textContent = body;
  el('confirmPrimary').textContent = primaryLabel;
  el('confirmSecondary').hidden = !secondaryLabel;
  if (secondaryLabel) el('confirmSecondary').textContent = secondaryLabel;
  pendingConfirm = { onPrimary, onSecondary };
  el('confirmDialog').showModal();
}

function triggerDownload(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('href', url);
  a.setAttribute('download', filename);
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function csvCell(val) {
  let s = String(val ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  if (/[",\r\n]/.test(s)) return '"' + s.replaceAll('"', '""') + '"';
  return s;
}

function exportCsv(monthOnly) {
  const rows = (monthOnly ? state.entries.filter(e => e.date.startsWith(selectedMonth)) : state.entries.slice())
    .sort((a, b) => a.date.localeCompare(b.date));
  const lines = [['date', 'type', 'category', 'amount', 'currency', 'note'].join(',')];
  for (const r of rows) {
    const cat = getCategory(r.categoryId, r.type);
    lines.push([
      csvCell(r.date),
      csvCell(r.type),
      csvCell(cat.name),
      csvCell(r.amount),
      csvCell(state.currency),
      csvCell(r.note || '')
    ].join(','));
  }
  const suffix = monthOnly ? selectedMonth : 'all';
  triggerDownload(`ledger-lite-${suffix}.csv`, '\uFEFF' + lines.join('\r\n') + '\r\n', 'text/csv;charset=utf-8');
  showToast(ui().exportedCsvToast);
}

function exportJson() {
  const payload = JSON.stringify({
    app: APP_ID,
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    currency: state.currency,
    categories: state.categories,
    entries: state.entries
  }, null, 2);
  triggerDownload(`ledger-lite-backup-${todayStr()}.json`, payload, 'application/json;charset=utf-8');
  showToast(ui().exportedJsonToast);
}

// Wire events
el('dateInput').value = todayStr();

const language = el('language');
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));
language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(LANG_KEY, choice);
    else localStorage.removeItem(LANG_KEY);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};
window.addEventListener('languagechange', () => { if (!choice) translate(); });

el('currencySelect').onchange = async () => {
  const next = el('currencySelect').value;
  if (!CURRENCIES[next]) return;
  state.currency = next;
  if (!await saveState()) return;
  renderAll();
};

el('help').onclick = () => el('helpDialog').showModal();
el('errorReload').onclick = () => {
  el('errorBanner').hidden = true;
  state = loadState();
  baseline = snapshot(state);
  renderAll();
};

el('shareTool').onclick = async () => {
  const copy = ui();
  const payload = { title: el('appTitle').textContent, text: copy.shareText, url: SHARE_URL };
  if (navigator.share) {
    try {
      await navigator.share(payload);
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  const textToCopy = `${payload.title} — ${payload.text}\n${payload.url}`;
  try {
    await navigator.clipboard.writeText(textToCopy);
    showToast(copy.shareCopied);
  } catch {
    showToast(payload.url, 3200);
  }
};

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  el('pwaInstallBtn').hidden = false;
});
el('pwaInstallBtn').onclick = async () => {
  if (!deferredInstallPrompt) return;
  const promptEvent = deferredInstallPrompt;
  deferredInstallPrompt = null;
  el('pwaInstallBtn').hidden = true;
  try {
    await promptEvent.prompt();
    await promptEvent.userChoice;
  } catch {}
};

el('prevMonth').onclick = () => {
  selectedMonth = shiftMonth(selectedMonth, -1);
  activeTrendMonth = selectedMonth;
  renderAll();
};
el('nextMonth').onclick = () => {
  selectedMonth = shiftMonth(selectedMonth, 1);
  activeTrendMonth = selectedMonth;
  renderAll();
};
el('currentMonthBtn').onclick = () => {
  selectedMonth = monthStr();
  activeTrendMonth = selectedMonth;
  renderAll();
};

el('typeExpense').onclick = () => setEntryType('expense');
el('typeIncome').onclick = () => setEntryType('income');

el('amountInput').oninput = () => {
  el('amountHint').hidden = true;
};

el('entryForm').onsubmit = async event => {
  event.preventDefault();
  if (writing) return;
  const amt = parseAmount(el('amountInput').value);
  if (amt === null) {
    el('amountHint').textContent = ui().errAmount;
    el('amountHint').hidden = false;
    el('amountInput').focus();
    return;
  }
  const dateVal = el('dateInput').value;
  if (!validDate(dateVal)) {
    el('amountHint').textContent = ui().errDate;
    el('amountHint').hidden = false;
    el('dateInput').focus();
    return;
  }
  el('amountHint').hidden = true;
  const noteVal = (el('noteInput').value || '').trim().slice(0, 80);
  const entry = {
    id: safeId('ent'),
    type: entryType,
    amount: amt,
    categoryId: selectedCategoryId,
    date: dateVal,
    note: noteVal,
    createdAt: Date.now()
  };
  state.entries.push(entry);
  selectedMonth = dateVal.slice(0, 7);
  activeTrendMonth = selectedMonth;
  if (!await saveState()) return;
  el('amountInput').value = '';
  el('noteInput').value = '';
  renderAll();
  const cat = getCategory(entry.categoryId, entry.type);
  showToast(`${ui().addedToast} · ${cat.name} ${formatMoney(entry.amount)}`, 2200);
};

el('tabLedger').onclick = () => switchTab('ledger');
el('tabTrends').onclick = () => switchTab('trends');
el('tabManage').onclick = () => switchTab('manage');

el('searchInput').oninput = renderLedger;
el('filterCategory').onchange = renderLedger;

el('breakExpense').onclick = () => {
  breakdownType = 'expense';
  el('breakExpense').classList.add('active');
  el('breakExpense').setAttribute('aria-pressed', 'true');
  el('breakIncome').classList.remove('active');
  el('breakIncome').setAttribute('aria-pressed', 'false');
  renderBreakdown();
};
el('breakIncome').onclick = () => {
  breakdownType = 'income';
  el('breakIncome').classList.add('active');
  el('breakIncome').setAttribute('aria-pressed', 'true');
  el('breakExpense').classList.remove('active');
  el('breakExpense').setAttribute('aria-pressed', 'false');
  renderBreakdown();
};

el('mgrCatExpense').onclick = () => {
  manageCatType = 'expense';
  el('mgrCatExpense').classList.add('active');
  el('mgrCatExpense').setAttribute('aria-pressed', 'true');
  el('mgrCatIncome').classList.remove('active');
  el('mgrCatIncome').setAttribute('aria-pressed', 'false');
  renderManageCategories();
};
el('mgrCatIncome').onclick = () => {
  manageCatType = 'income';
  el('mgrCatIncome').classList.add('active');
  el('mgrCatIncome').setAttribute('aria-pressed', 'true');
  el('mgrCatExpense').classList.remove('active');
  el('mgrCatExpense').setAttribute('aria-pressed', 'false');
  renderManageCategories();
};

el('openAddCat').onclick = () => openCatDialog(null, entryType);
el('manageAddCat').onclick = () => openCatDialog(null, manageCatType);

el('editTypeExpense').onclick = () => { editEntryType = 'expense'; syncEditTypeButtons(); };
el('editTypeIncome').onclick = () => { editEntryType = 'income'; syncEditTypeButtons(); };

el('editForm').onsubmit = async event => {
  event.preventDefault();
  const entry = state.entries.find(e => e.id === editingEntryId);
  if (!entry) return;
  const amt = parseAmount(el('editAmount').value);
  if (amt === null) {
    el('editError').textContent = ui().errAmount;
    el('editError').hidden = false;
    return;
  }
  const dateVal = el('editDate').value;
  if (!validDate(dateVal)) {
    el('editError').textContent = ui().errDate;
    el('editError').hidden = false;
    return;
  }
  // A starter entry edited by the user is now personal data.
  entry.sample = false;
  entry.type = editEntryType;
  entry.amount = amt;
  entry.categoryId = el('editCategory').value;
  entry.date = dateVal;
  entry.note = (el('editNote').value || '').trim().slice(0, 80);
  selectedMonth = dateVal.slice(0, 7);
  if (!await saveState()) return;
  el('editDialog').close();
  renderAll();
  showToast(ui().savedToast);
};

el('editDeleteBtn').onclick = async () => {
  if (writing) return;
  const idx = state.entries.findIndex(e => e.id === editingEntryId);
  if (idx === -1) return;
  const removed = state.entries.splice(idx, 1)[0];
  const catName = getCategory(removed.categoryId, removed.type).name;
  if (!await saveState()) return;
  el('editDialog').close();
  renderAll();
  showToast(`${ui().deletedToast} · ${catName} ${formatMoney(removed.amount)}`, 5000, async () => {
    state.entries.push(removed);
    if (!await saveState('undo')) return;
    renderAll();
    showToast(ui().restoredToast);
  });
};

el('catTypeExpense').onclick = () => {
  catEditType = 'expense';
  el('catTypeExpense').classList.add('active');
  el('catTypeIncome').classList.remove('active');
};
el('catTypeIncome').onclick = () => {
  catEditType = 'income';
  el('catTypeIncome').classList.add('active');
  el('catTypeExpense').classList.remove('active');
};

el('catForm').onsubmit = async event => {
  event.preventDefault();
  const name = (el('catNameInput').value || '').trim().slice(0, 20);
  if (!name) {
    el('catError').textContent = ui().errCatName;
    el('catError').hidden = false;
    return;
  }
  if (editingCatId) {
    const existing = state.categories.find(c => c.id === editingCatId);
    if (existing) {
      if (name !== categoryDisplayName(existing)) existing.builtin = false;
      existing.name = name;
      existing.icon = catEditIcon;
      existing.color = catEditColor;
    }
  } else {
    const id = safeId('cat');
    state.categories.push({ id, type: catEditType, name, icon: catEditIcon, color: catEditColor, builtin: false });
    if (catEditType === entryType) selectedCategoryId = id;
  }
  if (!await saveState()) return;
  el('catDialog').close();
  renderAll();
  showToast(ui().catSavedToast);
};

el('catDeleteBtn').onclick = () => {
  const cat = state.categories.find(c => c.id === editingCatId);
  if (!cat || cat.id === 'other_exp' || cat.id === 'other_inc') return;
  const countUsed = state.entries.filter(e => e.categoryId === cat.id).length;
  const fallbackId = cat.type === 'income' ? 'other_inc' : 'other_exp';
  const doDelete = async () => {
    const prevCats = state.categories.slice();
    const prevEntries = state.entries.map(e => ({ ...e }));
    for (const e of state.entries) {
      if (e.categoryId === cat.id) e.categoryId = fallbackId;
    }
    state.categories = state.categories.filter(c => c.id !== cat.id);
    if (selectedCategoryId === cat.id) selectedCategoryId = fallbackId;
    if (!await saveState()) return;
    el('catDialog').close();
    renderAll();
    showToast(ui().catDeletedToast, 5000, async () => {
      state.categories = prevCats;
      state.entries = prevEntries;
      if (!await saveState('undo')) return;
      renderAll();
      showToast(ui().restoredToast);
    });
  };
  if (countUsed > 0) {
    el('catDialog').close();
    openConfirm({
      title: ui().delCatTitle,
      body: ui().delCatBody.replace('{name}', cat.name).replace('{n}', String(countUsed)),
      primaryLabel: ui().delCatAction,
      onPrimary: doDelete
    });
  } else {
    doDelete();
  }
};

el('clearSampleBtn').onclick = () => {
  openConfirm({
    title: ui().sampleClearTitle,
    body: ui().sampleClearBody,
    primaryLabel: ui().sampleClearAction,
    onPrimary: async () => {
      const backup = state.entries.filter(e => e.sample);
      const wasSample = state.isSample;
      state.entries = state.entries.filter(e => !e.sample);
      state.isSample = false;
      if (!await saveState()) return;
      renderAll();
      showToast(ui().sampleCleared, 5000, async () => {
        state.entries.push(...backup);
        state.isSample = wasSample;
        if (!await saveState('undo')) return;
        renderAll();
        showToast(ui().restoredToast);
      });
    }
  });
};

el('loadSampleBtn').onclick = async () => {
  if (writing) return;
  const sample = buildSampleEntries(currentLang(), state.currency);
  const existingIds = new Set(state.entries.map(e => e.id));
  const added = sample.filter(row => !existingIds.has(row.id));
  state.entries.push(...added);
  state.isSample = true;
  selectedMonth = monthStr();
  if (!await saveState()) return;
  renderAll();
  showToast(ui().sampleLoadedToast, 5000, async () => {
    state.entries = state.entries.filter(e => !added.some(row => row.id === e.id && same(row, e)));
    state.isSample = false;
    if (!await saveState('undo')) return;
    renderAll();
    showToast(ui().restoredToast);
  });
};

el('clearAllBtn').onclick = () => {
  openConfirm({
    title: ui().clearConfirmTitle,
    body: ui().clearConfirmBody,
    primaryLabel: ui().clearConfirmAction,
    onPrimary: async () => {
      const backup = state.entries.slice();
      const wasSample = state.isSample;
      state.entries = [];
      state.isSample = false;
      if (!await saveState('replace')) return;
      renderAll();
      showToast(ui().clearedToast, 5000, async () => {
        state.entries.push(...backup);
        state.isSample = wasSample;
        if (!await saveState('undo')) return;
        renderAll();
        showToast(ui().restoredToast);
      });
    }
  });
};

el('exportJsonBtn').onclick = exportJson;
el('exportCsvMonthBtn').onclick = () => exportCsv(true);
el('exportCsvAllBtn').onclick = () => exportCsv(false);
el('importJsonBtn').onclick = () => el('importFileInput').click();

el('importFileInput').onchange = async event => {
  const file = event.target.files?.[0];
  event.target.value = '';
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const incoming = normalizeState(parsed, currentLang());
    if (!incoming) throw Error('invalid');
    openConfirm({
      title: ui().importTitle,
      body: ui().importBody.replace('{n}', String(incoming.entries.length)).replace('{c}', String(incoming.categories.length)),
      primaryLabel: ui().importMerge,
      secondaryLabel: ui().importReplace,
      onPrimary: async () => {
        const catIds = new Set(state.categories.map(c => c.id));
        for (const c of incoming.categories) if (!catIds.has(c.id)) state.categories.push(c);
        const entIds = new Set(state.entries.map(e => e.id));
        for (const e of incoming.entries) if (!entIds.has(e.id)) state.entries.push(e);
        state.isSample = false;
        if (!await saveState()) return;
        renderAll();
        showToast(ui().importedToast);
      },
      onSecondary: async () => {
        const prev = JSON.parse(JSON.stringify(state));
        state = incoming;
        state.isSample = false;
        if (!await saveState('replace')) return;
        renderAll();
        showToast(ui().importedToast, 5000, async () => {
          state = prev;
          if (!await saveState('replace')) return;
          renderAll();
          showToast(ui().restoredToast);
        });
      }
    });
  } catch {
    showToast(ui().errImportInvalid, 3500);
  }
};

el('confirmPrimary').onclick = () => {
  const fn = pendingConfirm?.onPrimary;
  pendingConfirm = null;
  el('confirmDialog').close();
  if (fn) fn();
};
el('confirmSecondary').onclick = () => {
  const fn = pendingConfirm?.onSecondary;
  pendingConfirm = null;
  el('confirmDialog').close();
  if (fn) fn();
};
el('confirmCancel').onclick = () => {
  pendingConfirm = null;
  el('confirmDialog').close();
};

el('toastUndo').onclick = () => {
  const fn = undoHandler;
  hideToast();
  if (fn) fn();
};

document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
  const tag = event.target?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (event.key === '?' && !document.querySelector('dialog[open]')) {
    event.preventDefault();
    el('helpDialog').showModal();
  }
});

window.addEventListener('error', () => {
  el('errorMessage').textContent = ui().errGeneric;
  el('errorBanner').hidden = false;
});
window.addEventListener('unhandledrejection', () => {
  el('errorMessage').textContent = ui().errGeneric;
  el('errorBanner').hidden = false;
});

translate();
