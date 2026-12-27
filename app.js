'use strict';
/* حسابك | Hesabak — voice-first personal finance, data stays yours. */
const CURRENCIES = ['EGP', 'SAR', 'AED', 'USD', 'EUR', 'KWD'];
const CURRENCY_NAMES = {
  EGP: { ar: 'جنيه', en: 'EGP' }, SAR: { ar: 'ريال', en: 'SAR' }, AED: { ar: 'درهم', en: 'AED' },
  USD: { ar: 'دولار', en: 'USD' }, EUR: { ar: 'يورو', en: 'EUR' }, KWD: { ar: 'دينار', en: 'KWD' }
};
const DEFAULT_RATES = { EGP: 1, SAR: 13, AED: 13.3, USD: 49, EUR: 53, KWD: 159 };
const CATEGORIES = {
  expense: [
    { id: 'rent', ar: 'إيجار', en: 'Rent', icon: '🔑', color: '#a855f7' },
    { id: 'food', ar: 'أكل', en: 'Food', icon: '🍔', color: '#f97316' },
    { id: 'transport', ar: 'مواصلات', en: 'Transport', icon: '🚗', color: '#0ea5e9' },
    { id: 'bills', ar: 'فواتير', en: 'Bills', icon: '🧾', color: '#64748b' },
    { id: 'housing', ar: 'سكن', en: 'Housing', icon: '🏠', color: '#8b5cf6' },
    { id: 'shopping', ar: 'تسوق', en: 'Shopping', icon: '🛍️', color: '#ec4899' },
    { id: 'health', ar: 'صحة', en: 'Health', icon: '💊', color: '#ef4444' },
    { id: 'education', ar: 'تعليم', en: 'Education', icon: '🎓', color: '#14b8a6' },
    { id: 'entertainment', ar: 'ترفيه', en: 'Entertainment', icon: '🎬', color: '#f59e0b' },
    { id: 'subscriptions', ar: 'اشتراكات', en: 'Subscriptions', icon: '🔁', color: '#6366f1' },
    { id: 'savings', ar: 'ادخار', en: 'Savings', icon: '🐷', color: '#22c55e' },
    { id: 'other', ar: 'أخرى', en: 'Other', icon: '📦', color: '#94a3b8' }
  ],
  income: [
    { id: 'salary', ar: 'مرتب', en: 'Salary', icon: '💼', color: '#10b981' },
    { id: 'freelance', ar: 'عمل حر', en: 'Freelance', icon: '🧑‍💻', color: '#0ea5e9' },
    { id: 'investment', ar: 'استثمار', en: 'Investment', icon: '📈', color: '#f59e0b' },
    { id: 'other_income', ar: 'أخرى', en: 'Other', icon: '💰', color: '#94a3b8' }
  ]
};
const PAYMENT_METHODS = {
  cash: { ar: 'كاش', en: 'Cash', icon: '💵' }, card: { ar: 'كارت بنكي', en: 'Bank card', icon: '💳' },
  wallet: { ar: 'محفظة موبايل', en: 'Mobile wallet', icon: '📱' }, instapay: { ar: 'InstaPay', en: 'InstaPay', icon: '⚡' }
};
const ACCOUNT_TYPES = {
  cash: { ar: 'كاش', en: 'Cash', icon: '💵' }, bank: { ar: 'بنك', en: 'Bank', icon: '🏦' },
  card: { ar: 'بطاقة', en: 'Card', icon: '💳' }, wallet: { ar: 'محفظة إلكترونية', en: 'E-wallet', icon: '📱' }
};
const ASSET_KINDS = {
  stocks: { ar: 'أسهم / بورصة', en: 'Stocks', icon: '📈', color: '#2dd4bf' },
  fund: { ar: 'صندوق استثمار', en: 'Investment fund', icon: '🧺', color: '#a3e635' },
  gold: { ar: 'ذهب (جرام)', en: 'Gold (grams)', icon: '🥇', color: '#f59e0b' },
  certificate: { ar: 'شهادات بنكية', en: 'Bank certificates', icon: '🏦', color: '#38bdf8' },
  other: { ar: 'أصل آخر', en: 'Other asset', icon: '📦', color: '#94a3b8' }
};
const INVESTMENT_KINDS = ['stocks', 'fund', 'certificate'];
const I18N = {
  ar: {
    appName: 'حسابك', tagline: 'مصروفاتك بصوتك، وبياناتك عندك',
    home: 'الرئيسية', transactions: 'المعاملات', ask: 'اسأل فلوسك', plan: 'التخطيط', more: 'المزيد',
    monthIncome: 'دخل الشهر', monthExpense: 'مصروفات الشهر', balance: 'الفرق', savingsRate: 'نسبة الادخار',
    voiceTitle: 'سجّل بصوتك', voiceHint: 'اضغط واتكلم، زي: «صرفت 180 جنيه في ستاربكس»',
    voiceUnsupported: 'المتصفح ده لا يدعم التسجيل الصوتي. اكتب الجملة هنا وهنفهمها بنفس الطريقة.',
    smartPlaceholder: 'اكتب: صرفت 250 مواصلات', parse: 'افهم وسجّل',
    smsTitle: 'الصق رسالة البنك', smsHint: 'الصق نص رسالة البنك أو المحفظة وهنستخرج العملية. المتصفح لا يقدر يقرأ رسائلك تلقائيًا، فاللصق هو الطريقة الصريحة. النص الأصلي لا يُحفظ أبدًا.',
    smsPlaceholder: 'الصق رسالة البنك هنا…', smsParse: 'استخرج العملية',
    recent: 'آخر المعاملات', seeAll: 'شوف الكل', byCategory: 'المصروفات حسب التصنيف',
    last6: 'آخر 6 شهور', topMerchants: 'أكتر أماكن صرفت فيها', upcoming: 'قادم هذا الشهر',
    emptyTitle: 'لسه مفيش بيانات', emptyHint: 'سجّل أول مصروف بصوتك أو بالكتابة، أو جرّب البيانات التجريبية عشان تشوف التطبيق شغال إزاي.',
    demo: 'بيانات تجريبية للتجربة', addTx: 'إضافة معاملة', expense: 'مصروف', income: 'دخل', transfer: 'تحويل',
    amount: 'المبلغ', category: 'التصنيف', merchant: 'المكان / الجهة', note: 'ملاحظة', date: 'التاريخ',
    account: 'الحساب', toAccount: 'إلى حساب', currency: 'العملة', save: 'حفظ', cancel: 'إلغاء',
    edit: 'تعديل', del: 'حذف', confirmTx: 'راجع العملية قبل الحفظ', saved: 'اتحفظت ✅',
    search: 'ابحث…', all: 'الكل', budgets: 'ميزانيات التصنيفات', goals: 'أهداف الادخار',
    recurring: 'فواتير واشتراكات متكررة', accounts: 'الحسابات والمحافظ', netWorth: 'صافي الثروة',
    settings: 'الإعدادات', add: 'إضافة', remaining: 'فاضل', over: 'عدّيت الحد', nearLimit: 'قربت من الحد',
    spentOf: 'صرفت', of: 'من', dueDay: 'يوم الاستحقاق', markPaid: 'اتدفعت', paid: 'مدفوعة',
    target: 'الهدف', savedAmt: 'المدّخر', contribute: 'أضف مبلغ', name: 'الاسم', type: 'النوع',
    opening: 'الرصيد الافتتاحي', totalBalance: 'إجمالي الأرصدة', assets: 'الأصول', liabilities: 'الالتزامات',
    gold: 'ذهب (جرام)', certificate: 'شهادات بنكية', otherAsset: 'أصل آخر', grams: 'الجرامات',
    pricePerGram: 'سعر الجرام', value: 'القيمة', remainingDebt: 'المتبقي', monthlyPay: 'القسط الشهري',
    askTitle: 'اسأل فلوسك', askHint: 'اسأل عن مصروفاتك وهنرد من بياناتك أنت، من غير ما أي حاجة تطلع بره جهازك.',
    askPlaceholder: 'صرفت كام الشهر ده؟', askBtn: 'اسأل',
    language: 'اللغة', theme: 'المظهر', dark: 'داكن', light: 'فاتح', baseCurrency: 'العملة الأساسية',
    monthStart: 'بداية الشهر المالي (يوم القبض)', rates: 'أسعار الصرف مقابل العملة الأساسية (يدوي)',
    exportJson: 'تصدير نسخة احتياطية JSON', importJson: 'استيراد نسخة احتياطية', exportCsv: 'تصدير CSV',
    resetAll: 'مسح كل البيانات', privacy: 'الخصوصية', removeDemo: '🧹 مسح البيانات التجريبية بس', demoRemoved: 'اتمسحت البيانات التجريبية، بياناتك زي ما هي ✅',
    privacyText: 'كضيف، بياناتك محفوظة في متصفحك على جهازك فقط. ولو سجلت دخول، بياناتك بتتزامن مع حسابك انت بس عشان توصلها من أي جهاز، ومحدش غيرك يقدر يشوفها. مفيش تتبّع ولا إعلانات. قفل التطبيق قفل محلي على الجهاز. وخد نسخة احتياطية من وقت للتاني للأمان.',
    lockNow: 'اقفل التطبيق', changePassword: 'تغيير كلمة المرور', autoLock: 'القفل التلقائي بعد خمول (دقائق، 0 = إيقاف)',
    customCategory: 'تصنيف جديد', addCategory: 'أضف تصنيف', listening: 'بسمعك… اتكلم دلوقتي',
    micDenied: 'المايكروفون مرفوض. اسمح بيه من إعدادات المتصفح أو اكتب الجملة.',
    noAmount: 'مش لاقي مبلغ في الجملة. جرّب: «صرفت 180 جنيه في ستاربكس».',
    confirmDelete: 'متأكد إنك عايز تحذف؟', yesDelete: 'أيوه، احذف',
    installments: 'أقساط', bill: 'فاتورة', subscription: 'اشتراك',
    fromAccount: 'من حساب', transferDone: 'تم التحويل ✅'
  },
  en: {
    appName: 'Hesabak', tagline: 'Your money by voice, your data stays yours',
    home: 'Home', transactions: 'Transactions', ask: 'Ask', plan: 'Plan', more: 'More',
    monthIncome: 'Income this month', monthExpense: 'Spent this month', balance: 'Difference', savingsRate: 'Savings rate',
    voiceTitle: 'Record by voice', voiceHint: 'Tap and talk, e.g. “spent 180 at Starbucks”',
    voiceUnsupported: 'This browser does not support voice recognition. Type the sentence and we will parse it the same way.',
    smartPlaceholder: 'Type: spent 250 on transport', parse: 'Parse & record',
    smsTitle: 'Paste a bank SMS', smsHint: 'Paste a bank or wallet message and we extract the transaction. A browser cannot read your SMS automatically, so pasting is the honest way. The original text is never stored.',
    smsPlaceholder: 'Paste the bank SMS here…', smsParse: 'Extract transaction',
    recent: 'Recent transactions', seeAll: 'See all', byCategory: 'Spending by category',
    last6: 'Last 6 months', topMerchants: 'Top places you spent at', upcoming: 'Due this month',
    emptyTitle: 'No data yet', emptyHint: 'Record your first expense by voice or typing, or load demo data to see how it works.',
    demo: 'Load demo data', addTx: 'Add transaction', expense: 'Expense', income: 'Income', transfer: 'Transfer',
    amount: 'Amount', category: 'Category', merchant: 'Place / merchant', note: 'Note', date: 'Date',
    account: 'Account', toAccount: 'To account', currency: 'Currency', save: 'Save', cancel: 'Cancel',
    edit: 'Edit', del: 'Delete', confirmTx: 'Review before saving', saved: 'Saved ✅',
    search: 'Search…', all: 'All', budgets: 'Category budgets', goals: 'Savings goals',
    recurring: 'Recurring bills & subscriptions', accounts: 'Accounts & wallets', netWorth: 'Net worth',
    settings: 'Settings', add: 'Add', remaining: 'left', over: 'over limit', nearLimit: 'near limit',
    spentOf: 'Spent', of: 'of', dueDay: 'Due day', markPaid: 'Mark paid', paid: 'Paid',
    target: 'Target', savedAmt: 'Saved', contribute: 'Add money', name: 'Name', type: 'Type',
    opening: 'Opening balance', totalBalance: 'Total balances', assets: 'Assets', liabilities: 'Liabilities',
    gold: 'Gold (grams)', certificate: 'Bank certificates', otherAsset: 'Other asset', grams: 'Grams',
    pricePerGram: 'Price per gram', value: 'Value', remainingDebt: 'Remaining', monthlyPay: 'Monthly payment',
    askTitle: 'Ask your money', askHint: 'Ask about your spending; answers come from your own data, nothing leaves your device.',
    askPlaceholder: 'How much did I spend this month?', askBtn: 'Ask',
    language: 'Language', theme: 'Theme', dark: 'Dark', light: 'Light', baseCurrency: 'Base currency',
    monthStart: 'Financial month start (payday)', rates: 'Exchange rates vs base currency (manual)',
    exportJson: 'Export JSON backup', importJson: 'Import backup', exportCsv: 'Export CSV',
    resetAll: 'Erase all data', privacy: 'Privacy', removeDemo: '🧹 Remove demo data only', demoRemoved: 'Demo data removed; your data is untouched ✅',
    privacyText: 'As a guest, your data lives in your browser on your device only. If you sign in, your data syncs to your own account so you can reach it from any device, and nobody else can see it. No tracking, no ads. The app lock is a local device lock. Export a backup now and then to be safe.',
    lockNow: 'Lock app', changePassword: 'Change password', autoLock: 'Auto-lock after inactivity (minutes, 0 = off)',
    customCategory: 'New category', addCategory: 'Add category', listening: 'Listening… speak now',
    micDenied: 'Microphone denied. Allow it in browser settings or type the sentence.',
    noAmount: 'No amount found. Try: “spent 180 at Starbucks”.',
    confirmDelete: 'Are you sure you want to delete?', yesDelete: 'Yes, delete',
    installments: 'Installments', bill: 'Bill', subscription: 'Subscription',
    fromAccount: 'From account', transferDone: 'Transfer done ✅'
  }
};

/* ---------- pure helpers (also unit-tested in Node) ---------- */
function normalizeDigits(s) {
  return String(s == null ? '' : s)
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
}
function normalizeArabic(s) {
  return normalizeDigits(s).toLowerCase()
    .replace(/[إأآا]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/[ً-ٰٟ]/g, '').replace(/\s+/g, ' ').trim();
}
const CATEGORY_KEYWORDS = [
  ['rent', ['ايجار', 'إيجار', 'rent']],
  ['bills', ['كهربا', 'كهرباء', 'مياه', 'فاتوره', 'فاتورة', 'فواتير', 'انترنت', 'إنترنت', 'bill', 'electricity', 'internet']],
  ['savings', ['ادخار', 'حوشت', 'وفّرت', 'وفرت', 'savings', 'saved']],
  ['food', ['ستاربكس', 'starbucks', 'قهوه', 'قهوة', 'كافيه', 'مطعم', 'اكل', 'أكل', 'بيتزا', 'برجر', 'فطار', 'غدا', 'عشا', 'سوبر ماركت', 'بقاله', 'restaurant', 'coffee', 'food', 'pizza', 'burger', 'groceries', 'cafe']],
  ['transport', ['مواصلات', 'اوبر', 'أوبر', 'كريم', 'uber', 'careem', 'بنزين', 'تاكسي', 'مترو', 'اتوبيس', 'أوتوبيس', 'transport', 'taxi', 'fuel', 'gas']],
  ['housing', ['سكن', 'صيانة البيت', 'housing', 'home maintenance']],
  ['shopping', ['تسوق', 'كارفور', 'carrefour', 'امازون', 'amazon', 'ملابس', 'هدوم', 'shopping', 'clothes', 'mall', 'مول']],
  ['health', ['صيدليه', 'صيدلية', 'دكتور', 'مستشفى', 'علاج', 'pharmacy', 'doctor', 'hospital', 'clinic']],
  ['education', ['كورس', 'تعليم', 'مدرسه', 'جامعه', 'كتاب', 'course', 'education', 'school', 'book', 'udemy']],
  ['entertainment', ['سينما', 'ترفيه', 'لعب', 'جيم', 'cinema', 'movie', 'game', 'gym']],
  ['subscriptions', ['اشتراك', 'نتفليكس', 'netflix', 'سبوتيفاي', 'spotify', 'youtube', 'يوتيوب', 'subscription', 'shahid', 'شاهد', 'watch it', 'واتش ات']]
];
function guessCategory(text, type) {
  const t = normalizeArabic(text);
  if (type === 'income') {
    if (/مرتب|راتب|salary|payroll/.test(t)) return 'salary';
    if (/عمل حر|فريلانس|freelance|مشروع/.test(t)) return 'freelance';
    if (/استثمار|ارباح|أرباح|توزيعات|investment|dividend/.test(t)) return 'investment';
    return 'other_income';
  }
  for (const [cat, words] of CATEGORY_KEYWORDS) {
    for (const w of words) if (t.includes(normalizeArabic(w))) return cat;
  }
  return 'other';
}
const CURRENCY_WORDS = [
  ['EGP', ['جنيه', 'egp', 'le ', 'ج.م']], ['SAR', ['ريال', 'sar']], ['AED', ['درهم', 'aed']],
  ['USD', ['دولار', 'usd', '$']], ['EUR', ['يورو', 'eur', '€']], ['KWD', ['دينار', 'kwd']]
];
function guessCurrency(text, fallback) {
  const t = normalizeArabic(text);
  for (const [code, words] of CURRENCY_WORDS) for (const w of words) if (t.includes(normalizeArabic(w))) return code;
  return fallback || 'EGP';
}
const AR_NUMBER_WORDS = {
  'واحد': 1, 'اتنين': 2, 'اثنين': 2, 'تلاته': 3, 'ثلاثه': 3, 'اربعه': 4, 'خمسه': 5, 'سته': 6, 'سبعه': 7, 'تمانيه': 8, 'تسعه': 9, 'عشره': 10,
  'عشرين': 20, 'تلاتين': 30, 'اربعين': 40, 'خمسين': 50, 'ستين': 60, 'سبعين': 70, 'تمانين': 80, 'تسعين': 90,
  'ميه': 100, 'مائه': 100, 'ميتين': 200, 'تلتميه': 300, 'ربعمية': 400, 'ربعمائه': 400, 'خمسميه': 500, 'ستمية': 600, 'سبعمية': 700, 'تمنمية': 800, 'تسعمية': 900,
  'الف': 1000, 'ألف': 1000, 'الفين': 2000, 'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'ten': 10, 'twenty': 20, 'fifty': 50, 'hundred': 100, 'thousand': 1000
};
function extractAmount(text) {
  const t = normalizeDigits(text).replace(/,/g, '');
  const m = t.match(/\d+(?:\.\d+)?/);
  if (m) { const n = parseFloat(m[0]); if (isFinite(n) && n > 0 && n <= 1e9) return n; }
  const words = normalizeArabic(text).split(' ');
  let total = 0, found = false;
  for (const w of words) {
    const clean = w.replace(/^و/, '');
    if (AR_NUMBER_WORDS[w] != null) { total += AR_NUMBER_WORDS[w]; found = true; }
    else if (AR_NUMBER_WORDS[clean] != null && w.length > 1) { total += AR_NUMBER_WORDS[clean]; found = true; }
  }
  return found && total > 0 ? total : null;
}
function cleanMerchant(s) {
  return String(s || '').replace(/[.!؟?،,]+$/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);
}
function parseVoiceText(text, fallbackCurrency) {
  const raw = String(text || '').trim();
  if (!raw) return null;
  const amount = extractAmount(raw);
  if (amount == null) return null;
  const norm = normalizeArabic(raw);
  const income = /قبضت|استلمت|جالي|جت لي|دخل|مرتب|راتب|كسبت|received|salary|earned|income|got paid/.test(norm);
  const type = income ? 'income' : 'expense';
  let merchant = '';
  const mAr = raw.match(/(?:في|عند|من|لدى)\s+(.+)$/);
  const mEn = raw.match(/\b(?:at|from|to)\s+(.+)$/i);
  if (mAr) merchant = cleanMerchant(mAr[1]);
  else if (mEn) merchant = cleanMerchant(mEn[1]);
  merchant = merchant.replace(/[\d٠-٩.,]+/g, '').replace(/جنيه|ريال|درهم|دولار|يورو|دينار|egp|sar|aed|usd|eur|kwd/gi, '').replace(/\s+/g, ' ').trim();
  if (!merchant) {
    const catWords = ['مواصلات', 'اكل', 'أكل', 'تسوق', 'اشتراك', 'transport', 'food', 'shopping'];
    for (const w of catWords) if (norm.includes(normalizeArabic(w))) { merchant = w; break; }
  }
  return {
    type, amount, currency: guessCurrency(raw, fallbackCurrency),
    category: guessCategory(raw, type), merchant, note: '', date: todayISO(), source: 'voice'
  };
}
function parseSms(text, fallbackCurrency) {
  const raw = String(text || '').trim();
  if (!raw) return null;
  const noBalance = raw.replace(/(الرصيد|رصيدك|balance)[^0-9٠-٩]*[\d٠-٩.,]+/gi, ' ');
  const amount = extractAmount(noBalance);
  if (amount == null) return null;
  const norm = normalizeArabic(raw);
  const credit = /اضافه|إضافة|ايداع|إيداع|تحويل وارد|استلمت|تم اضافه|credit|deposit|received|salary/.test(norm);
  const debit = /خصم|شراء|سحب|دفع|debit|purchase|withdrawn|payment|paid/.test(norm);
  const type = credit && !debit ? 'income' : 'expense';
  let merchant = '';
  const m = raw.match(/(?:لدى|عند|من|إلى|الى|at|merchant[:\s]*|from)\s*[:\-]?\s*([^\n.,،]{2,60})/i);
  if (m) merchant = cleanMerchant(m[1].replace(/[\d٠-٩]{4,}/g, '').trim());
  let date = todayISO();
  const dm = normalizeDigits(raw).match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/) || normalizeDigits(raw).match(/(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
  if (dm) {
    let y, mo, d;
    if (dm[1].length === 4) { y = +dm[1]; mo = +dm[2]; d = +dm[3]; } else { d = +dm[1]; mo = +dm[2]; y = +dm[3]; }
    if (y >= 2000 && y <= 2100 && mo >= 1 && mo <= 12 && d >= 1 && d <= 31) {
      date = y + '-' + String(mo).padStart(2, '0') + '-' + String(d).padStart(2, '0');
    }
  }
  return {
    type, amount, currency: guessCurrency(raw, fallbackCurrency),
    category: guessCategory(raw, type), merchant, note: '', date, source: 'sms'
  };
}
function todayISO(d) {
  const x = d ? new Date(d) : new Date();
  return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
}
function periodRange(dateISO, monthStartDay) {
  const d = new Date(dateISO + 'T12:00:00');
  const startDay = Math.min(Math.max(1, monthStartDay || 1), 28);
  let start = new Date(d.getFullYear(), d.getMonth(), startDay);
  if (d.getDate() < startDay) start = new Date(d.getFullYear(), d.getMonth() - 1, startDay);
  const end = new Date(start.getFullYear(), start.getMonth() + 1, startDay);
  return { start: todayISO(start), end: todayISO(new Date(end.getTime() - 86400000)) };
}
function prevPeriodRange(dateISO, monthStartDay) {
  const cur = periodRange(dateISO, monthStartDay);
  const before = new Date(cur.start + 'T12:00:00');
  before.setDate(before.getDate() - 1);
  return periodRange(todayISO(before), monthStartDay);
}
function convert(amount, currency, state) {
  // All totals are shown in EGP; rates are EGP per 1 unit of the currency.
  if (!currency || currency === 'EGP') return amount;
  const rates = (state.settings && state.settings.rates) || DEFAULT_RATES;
  return amount * (rates[currency] || 1);
}
function txInPeriod(tx, range) { return tx.date >= range.start && tx.date <= range.end; }
function sumTx(state, range, type) {
  return state.transactions.filter((t) => t.type === type && txInPeriod(t, range))
    .reduce((s, t) => s + convert(t.amount, t.currency, state), 0);
}
function categoryTotals(state, range) {
  const map = {};
  state.transactions.filter((t) => t.type === 'expense' && txInPeriod(t, range))
    .forEach((t) => { map[t.category] = (map[t.category] || 0) + convert(t.amount, t.currency, state); });
  return Object.entries(map).map(([category, total]) => ({ category, total })).sort((a, b) => b.total - a.total);
}
function merchantTotals(state, range) {
  const map = {};
  state.transactions.filter((t) => t.type === 'expense' && txInPeriod(t, range) && t.merchant)
    .forEach((t) => { map[t.merchant] = (map[t.merchant] || 0) + convert(t.amount, t.currency, state); });
  return Object.entries(map).map(([merchant, total]) => ({ merchant, total })).sort((a, b) => b.total - a.total);
}
function accountBalance(state, account) {
  let bal = account.opening || 0;
  for (const t of state.transactions) {
    if (t.type === 'income' && t.accountId === account.id) bal += t.amount;
    else if (t.type === 'expense' && t.accountId === account.id) bal -= t.amount;
    else if (t.type === 'transfer') {
      if (t.accountId === account.id) bal -= t.amount;
      if (t.toAccountId === account.id) bal += (t.toAmount != null ? t.toAmount : t.amount);
    }
  }
  return bal;
}
function assetCurrentValue(a) {
  if (!a) return 0;
  if (a.kind === 'gold') return (a.grams || 0) * (a.pricePerGram || 0);
  return a.currentValue != null ? a.currentValue : (a.value || 0);
}
function assetInvested(a) { return a && a.investedAmount != null ? a.investedAmount : null; }
function assetProfitLoss(a) {
  const invested = assetInvested(a);
  if (invested == null) return null;
  const pl = assetCurrentValue(a) - invested;
  return { invested, current: assetCurrentValue(a), pl, pct: invested > 0 ? pl / invested * 100 : null };
}
function investmentSummary(state) {
  let current = 0, invested = 0, hasInvested = false;
  for (const a of state.assets || []) {
    if (!INVESTMENT_KINDS.includes(a.kind)) continue;
    const cur = convert(assetCurrentValue(a), a.currency || 'EGP', state);
    current += cur;
    const inv = assetInvested(a);
    if (inv != null) { hasInvested = true; invested += convert(inv, a.currency || 'EGP', state); }
  }
  const pl = hasInvested ? current - invested : null;
  return { current, invested: hasInvested ? invested : null, pl, pct: hasInvested && invested > 0 ? pl / invested * 100 : null };
}
function wealthAllocation(state) {
  const b = { cash: 0, bank: 0, cardsWallets: 0, investments: 0, gold: 0, otherAssets: 0 };
  let wallet = 0;
  for (const a of state.accounts || []) {
    const v = convert(accountBalance(state, a), a.currency, state);
    if (a.type === 'cash') b.cash += v;
    else if (a.type === 'bank') b.bank += v;
    else { b.cardsWallets += v; if (a.type === 'wallet') wallet += v; }
  }
  for (const a of state.assets || []) {
    const v = convert(assetCurrentValue(a), a.currency || 'EGP', state);
    if (INVESTMENT_KINDS.includes(a.kind)) b.investments += v;
    else if (a.kind === 'gold') b.gold += v;
    else b.otherAssets += v;
  }
  const dt = debtTotals(state);
  b.otherAssets += dt.owed; // money owed to you is an asset
  const liabilitiesOnly = (state.liabilities || []).reduce((sum, l) => sum + convert(l.remaining || 0, l.currency || 'EGP', state), 0);
  const liabilities = liabilitiesOnly + dt.owe;
  const totalAssets = Object.values(b).reduce((sum, v) => sum + v, 0);
  const buckets = Object.entries(b).map(([id, amount]) => ({ id, amount, pct: totalAssets > 0 ? amount / totalAssets * 100 : 0 }));
  const liquid = b.cash + b.bank + wallet;
  return { buckets, totalAssets, liabilities, liabilitiesOnly, debtsOwe: dt.owe, owedToMe: dt.owed,
    netWorth: totalAssets - liabilities,
    liquidity: { liquid, invested: b.investments, other: totalAssets - liquid - b.investments } };
}
function netWorth(state) {
  const accounts = (state.accounts || []).reduce((s, a) => s + convert(accountBalance(state, a), a.currency, state), 0);
  const assets = (state.assets || []).reduce((s, a) => s + convert(assetCurrentValue(a), a.currency || state.settings.currency, state), 0);
  const wa = wealthAllocation(state);
  return { accounts, assets, liabilities: wa.liabilities, owed: wa.owedToMe, total: wa.netWorth };
}
function budgetState(used, budget) {
  if (!budget || budget <= 0) return { pct: 0, state: 'none', remaining: null };
  const pct = used / budget * 100;
  return { pct, state: used > budget ? 'over' : pct >= 80 ? 'warn' : 'ok', remaining: budget - used };
}
function monthComparison(state, nowISO) {
  const cur = periodRange(nowISO || todayISO(), state.settings.monthStartDay);
  const prev = prevPeriodRange(nowISO || todayISO(), state.settings.monthStartDay);
  const one = (type) => {
    const current = sumTx(state, cur, type), previous = sumTx(state, prev, type);
    const diff = current - previous;
    return { current, previous, diff, pct: previous !== 0 ? diff / Math.abs(previous) * 100 : null };
  };
  const income = one('income'), expense = one('expense');
  const netCur = income.current - expense.current, netPrev = income.previous - expense.previous;
  return { income, expense, net: { current: netCur, previous: netPrev, diff: netCur - netPrev,
    pct: netPrev !== 0 ? (netCur - netPrev) / Math.abs(netPrev) * 100 : null } };
}
function goalPlan(goal, nowISO) {
  const remaining = Math.max(0, (goal.target || 0) - (goal.saved || 0));
  const pct = goal.target > 0 ? Math.min(100, (goal.saved || 0) / goal.target * 100) : 0;
  if (remaining <= 0) return { remaining: 0, pct: 100, monthsLeft: 0, monthly: 0, status: 'reached' };
  if (!goal.deadline) return { remaining, pct, monthsLeft: null, monthly: null, status: 'no-deadline' };
  const now = new Date((nowISO || todayISO()) + 'T12:00:00');
  const end = new Date(goal.deadline + 'T12:00:00');
  const days = Math.round((end - now) / 86400000);
  if (days < 0) return { remaining, pct, monthsLeft: 0, monthly: remaining, status: 'overdue' };
  const monthsLeft = Math.max(1, Math.ceil(days / 30.44));
  return { remaining, pct, monthsLeft, monthly: remaining / monthsLeft, status: 'active' };
}
function debtRemaining(d) { return Math.max(0, (d.amount || 0) - (d.paidAmount || 0)); }
function debtTotals(state) {
  let owe = 0, owed = 0;
  for (const d of state.debts || []) {
    const v = convert(debtRemaining(d), d.currency || 'EGP', state);
    if (d.direction === 'owed') owed += v; else owe += v;
  }
  return { owe, owed, net: owed - owe };
}
function recurringStatus(r, nowISO) {
  const now = new Date((nowISO || todayISO()) + 'T12:00:00');
  const period = todayISO(now).slice(0, 7);
  const paid = r.lastPaidPeriod === period;
  const dueIn = (y, m) => new Date(y, m, Math.min(r.dueDay, new Date(y, m + 1, 0).getDate()));
  let due = dueIn(now.getFullYear(), now.getMonth());
  if (paid) due = dueIn(now.getFullYear(), now.getMonth() + 1);
  const daysUntil = Math.round((due - new Date(todayISO(now) + 'T12:00:00')) / 86400000);
  return { paid, dueDate: todayISO(due), daysUntil, remind: !paid && daysUntil <= 3 };
}
function categoriesFor(state, type) {
  const hidden = new Set(state.hiddenCategories || []);
  const edits = state.categoryEdits || {};
  const base = (CATEGORIES[type] || []).filter((c) => !hidden.has(c.id))
    .map((c) => edits[c.id] ? Object.assign({}, c, { ar: edits[c.id], en: edits[c.id] }) : c);
  const custom = ((state.customCategories || {})[type] || [])
    .map((c) => ({ id: c.id, ar: c.name, en: c.name, icon: '🏷️', color: '#94a3b8', custom: true }));
  return base.concat(custom);
}
function deleteCategory(state, type, catId) {
  // Safe behavior: transactions/budgets/recurring move to أخرى; built-ins are hidden, customs removed.
  const fallback = type === 'income' ? 'other_income' : 'other';
  if (catId === fallback) return false;
  state.transactions.forEach((tx) => { if (tx.category === catId) tx.category = fallback; });
  state.recurring.forEach((r) => { if (r.category === catId) r.category = fallback; });
  if (state.budgets && state.budgets[catId] != null) {
    state.budgets[fallback] = (state.budgets[fallback] || 0) + state.budgets[catId];
    delete state.budgets[catId];
  }
  const custom = (state.customCategories || {})[type] || [];
  if (custom.some((c) => c.id === catId)) state.customCategories[type] = custom.filter((c) => c.id !== catId);
  else { state.hiddenCategories = state.hiddenCategories || []; if (!state.hiddenCategories.includes(catId)) state.hiddenCategories.push(catId); }
  if (state.categoryEdits) delete state.categoryEdits[catId];
  return true;
}
function fmt(amount, currency, lang) {
  const n = Math.round((amount + Number.EPSILON) * 100) / 100;
  const s = n.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US', { maximumFractionDigits: 2 });
  const name = (CURRENCY_NAMES[currency] || {})[lang === 'ar' ? 'ar' : 'en'] || currency;
  return s + ' ' + name;
}
function catLabel(state, catId, lang) {
  if (state.categoryEdits && state.categoryEdits[catId]) return state.categoryEdits[catId];
  const custom = ((state.customCategories || {}).expense || []).concat((state.customCategories || {}).income || [])
    .find((x) => x.id === catId);
  if (custom) return custom.name;
  for (const list of [CATEGORIES.expense, CATEGORIES.income]) {
    const c = list.find((x) => x.id === catId);
    if (c) return c[lang] || c.ar;
  }
  return catId;
}
function methodLabel(method, lang) {
  const m = PAYMENT_METHODS[method] || PAYMENT_METHODS.cash;
  return m[lang] || m.ar;
}
function answerQuestion(question, state, nowISO) {
  const q = normalizeArabic(question);
  const ar = /[؀-ۿ]/.test(question);
  const lang = ar ? 'ar' : 'en';
  const cur = state.settings.currency;
  const range = periodRange(nowISO || todayISO(), state.settings.monthStartDay);
  const prev = prevPeriodRange(nowISO || todayISO(), state.settings.monthStartDay);
  const spent = sumTx(state, range, 'expense');
  const income = sumTx(state, range, 'income');
  const cats = categoryTotals(state, range);
  const F = (n) => fmt(n, cur, lang);
  const breakdownCats = cats.slice(0, 5).map((c) => ({ label: catLabel(state, c.category, lang), amount: c.total }));
  // budget remaining for a named category
  const allCats = CATEGORIES.expense.concat(((state.customCategories || {}).expense || []).map((c) => ({ id: c.id, ar: c.name, en: c.name })));
  for (const c of allCats) {
    const nameHit = q.includes(normalizeArabic(c.ar)) || q.includes(c.en.toLowerCase()) ||
      normalizeArabic(c.ar).split(' ').some((w) => w.length >= 3 && q.includes(w));
    if (nameHit && /فاضل|باقي|ميزانيه|ميزانية|budget|left|remaining/.test(q)) {
      const budget = (state.budgets || {})[c.id];
      const used = (cats.find((x) => x.category === c.id) || {}).total || 0;
      if (budget == null) return { text: ar ? 'لسه محددتش ميزانية لتصنيف ' + c.ar + '. حددها من تبويب التخطيط.' : 'No budget set for ' + c.en + ' yet. Set it in the Plan tab.', breakdown: [] };
      const left = budget - used;
      return {
        text: ar ? (left >= 0 ? 'فاضل لك ' + F(left) + ' في ميزانية ' + c.ar + ' (صرفت ' + F(used) + ' من ' + F(budget) + ').'
                               : 'عدّيت ميزانية ' + c.ar + ' بـ' + F(-left) + ' (صرفت ' + F(used) + ' من ' + F(budget) + ').')
                 : (left >= 0 ? 'You have ' + F(left) + ' left in your ' + c.en + ' budget (spent ' + F(used) + ' of ' + F(budget) + ').'
                               : 'You are ' + F(-left) + ' over your ' + c.en + ' budget (spent ' + F(used) + ' of ' + F(budget) + ').'),
        breakdown: [{ label: ar ? 'المصروف' : 'Spent', amount: used }, { label: ar ? 'الميزانية' : 'Budget', amount: budget }]
      };
    }
  }
  if (/اكتر تصنيف|أكتر تصنيف|top category|biggest category|most.*categor/.test(q)) {
    if (!cats.length) return { text: ar ? 'لسه مفيش مصروفات الشهر ده.' : 'No expenses this month yet.', breakdown: [] };
    return { text: ar ? 'أكتر تصنيف صرفت فيه هو ' + catLabel(state, cats[0].category, lang) + ' بـ' + F(cats[0].total) + '.'
                       : 'Your top spending category is ' + catLabel(state, cats[0].category, lang) + ' at ' + F(cats[0].total) + '.', breakdown: breakdownCats };
  }
  if (/اكتر مكان|أكتر مكان|top merchant|where.*spend|فين صرفت/.test(q)) {
    const ms = merchantTotals(state, range);
    if (!ms.length) return { text: ar ? 'لسه مفيش أماكن مسجلة الشهر ده.' : 'No merchants recorded this month yet.', breakdown: [] };
    return { text: ar ? 'أكتر مكان صرفت فيه هو ' + ms[0].merchant + ' بـ' + F(ms[0].total) + '.'
                       : 'You spent most at ' + ms[0].merchant + ' (' + F(ms[0].total) + ').',
             breakdown: ms.slice(0, 5).map((m) => ({ label: m.merchant, amount: m.total })) };
  }
  if (/الشهر اللي فات|مقارنه|مقارنة|last month|compare/.test(q)) {
    const prevSpent = sumTx(state, prev, 'expense');
    const diff = spent - prevSpent;
    return { text: ar ? 'صرفت الشهر ده ' + F(spent) + '، والشهر اللي فات ' + F(prevSpent) + '، يعني ' + (diff > 0 ? 'زيادة ' + F(diff) : diff < 0 ? 'أقل بـ' + F(-diff) : 'نفس المبلغ') + '.'
                       : 'You spent ' + F(spent) + ' this month vs ' + F(prevSpent) + ' last month (' + (diff > 0 ? F(diff) + ' more' : diff < 0 ? F(-diff) + ' less' : 'the same') + ').',
             breakdown: [{ label: ar ? 'الشهر ده' : 'This month', amount: spent }, { label: ar ? 'الشهر اللي فات' : 'Last month', amount: prevSpent }] };
  }
  if (/دخلي|دخل|قبضت|income|earn|salary/.test(q)) {
    return { text: ar ? 'دخلك الشهر ده ' + F(income) + '.' : 'Your income this month is ' + F(income) + '.', breakdown: [] };
  }
  const bucketLabel = (id) => ({ cash: ar ? 'كاش' : 'Cash', bank: ar ? 'بنك' : 'Bank', cardsWallets: ar ? 'كروت ومحافظ' : 'Cards & wallets',
    investments: ar ? 'استثمارات' : 'Investments', gold: ar ? 'ذهب' : 'Gold', otherAssets: ar ? 'أصول أخرى' : 'Other assets' }[id] || id);
  if (/توزيع|موزعه|موزعة|allocation|distributed/.test(q)) {
    const wa = wealthAllocation(state);
    const parts = wa.buckets.filter((x) => x.amount !== 0)
      .map((x) => bucketLabel(x.id) + ' ' + F(x.amount) + ' (' + Math.round(x.pct) + '٪)');
    return { text: ar ? 'توزيع فلوسك: ' + (parts.join('، ') || 'لسه مفيش أصول مسجلة') + '. صافي ثروتك ' + F(wa.netWorth) + '.'
                       : 'Your allocation: ' + (parts.join(', ') || 'no assets recorded yet') + '. Net worth ' + F(wa.netWorth) + '.',
             breakdown: wa.buckets.filter((x) => x.amount !== 0).map((x) => ({ label: bucketLabel(x.id) + ' ' + Math.round(x.pct) + '٪', amount: x.amount })) };
  }
  if (/استثمار|بورصه|بورصة|اسهم|أسهم|invest|stocks/.test(q)) {
    const inv = investmentSummary(state);
    if (!inv.current && inv.invested == null) return { text: ar ? 'لسه مسجلتش استثمارات. ضيفها من المزيد ← صافي الثروة ← إضافة أصل واختار أسهم/بورصة أو صندوق استثمار.' : 'No investments recorded yet. Add them in More → Net worth → Add asset.', breakdown: [] };
    const plText = inv.pl == null ? '' : (ar ? '، ' + (inv.pl >= 0 ? 'مكسب ' : 'خسارة ') + F(Math.abs(inv.pl)) + (inv.pct != null ? ' (' + Math.round(inv.pct) + '٪)' : '') + ' عن اللي استثمرته ' + F(inv.invested)
                                              : ', ' + (inv.pl >= 0 ? 'up ' : 'down ') + F(Math.abs(inv.pl)) + (inv.pct != null ? ' (' + Math.round(inv.pct) + '%)' : '') + ' on ' + F(inv.invested) + ' invested');
    return { text: ar ? 'استثماراتك قيمتها دلوقتي ' + F(inv.current) + plText + '.' : 'Your investments are worth ' + F(inv.current) + plText + '.',
             breakdown: [{ label: ar ? 'القيمة الحالية' : 'Current value', amount: inv.current }]
               .concat(inv.invested != null ? [{ label: ar ? 'المستثمر' : 'Invested', amount: inv.invested }] : []) };
  }
  if (/صافي|ثروه|ثروة|net worth/.test(q)) {
    const wa = wealthAllocation(state);
    return { text: ar ? 'صافي ثروتك ' + F(wa.netWorth) + ' (أصول ' + F(wa.totalAssets) + ' − التزامات وديون ' + F(wa.liabilities) + ').'
                       : 'Your net worth is ' + F(wa.netWorth) + ' (assets ' + F(wa.totalAssets) + ' − liabilities & debts ' + F(wa.liabilities) + ').',
             breakdown: wa.buckets.filter((x) => x.amount !== 0).map((x) => ({ label: bucketLabel(x.id) + ' ' + Math.round(x.pct) + '٪', amount: x.amount })) };
  }
  if (/ادخر|ادخار|save|saving/.test(q)) {
    const rate = income > 0 ? Math.max(0, Math.round((income - spent) / income * 100)) : 0;
    return { text: ar ? 'الفرق بين دخلك ومصروفاتك الشهر ده ' + F(income - spent) + '، ونسبة ادخارك ' + rate + '٪.'
                       : 'You kept ' + F(income - spent) + ' this month, a ' + rate + '% savings rate.',
             breakdown: [{ label: ar ? 'الدخل' : 'Income', amount: income }, { label: ar ? 'المصروفات' : 'Expenses', amount: spent }] };
  }
  if (/صرفت|مصروف|مصروفات|spent|spend|expenses/.test(q)) {
    return { text: ar ? 'صرفت الشهر ده ' + F(spent) + '.' : 'You spent ' + F(spent) + ' this month.', breakdown: breakdownCats };
  }
  if (/رصيد|معايا|balance|how much.*have/.test(q)) {
    const nw = netWorth(state);
    return { text: ar ? 'إجمالي أرصدة حساباتك ' + F(nw.accounts) + '.' : 'Your total account balances are ' + F(nw.accounts) + '.', breakdown: [] };
  }
  return {
    text: ar ? 'مش فاهم السؤال ده لسه. جرّب تسأل: «صرفت كام الشهر ده؟» أو «أكتر تصنيف صرفت فيه؟» أو «فاضل كام في ميزانية الأكل؟»'
             : 'I do not understand that yet. Try: “How much did I spend this month?” or “What is my top category?”',
    breakdown: []
  };
}
function csvCell(v) {
  let s = String(v == null ? '' : v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}

/* ---------- PWA install helpers (pure, unit-tested) ---------- */
function installPlatform(ua, maxTouchPoints) {
  const u = String(ua || '');
  if (/FBAN|FBAV|Instagram|Line\//i.test(u)) return 'inapp';
  if (/iPhone|iPad|iPod/i.test(u) || (/Macintosh/i.test(u) && (maxTouchPoints || 0) > 1)) return 'ios';
  if (/Android/i.test(u)) return 'android';
  return 'desktop';
}
function isStandaloneDisplay(mediaMatches, navigatorStandalone) {
  return !!mediaMatches || navigatorStandalone === true;
}
function installSnoozed(snoozeUntil, now) {
  const until = Number(snoozeUntil) || 0;
  return until > (now == null ? Date.now() : now);
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { parseVoiceText, parseSms, answerQuestion, normalizeArabic, extractAmount, guessCategory, periodRange, prevPeriodRange, csvCell, netWorth, wealthAllocation, investmentSummary, assetCurrentValue, assetProfitLoss, accountBalance, convert, sumTx, budgetState, monthComparison, goalPlan, debtRemaining, debtTotals, recurringStatus, categoriesFor, deleteCategory, catLabel, todayISO, installPlatform, isStandaloneDisplay, installSnoozed, CATEGORIES, PAYMENT_METHODS };
}

/* ---------- browser app ---------- */
if (typeof document !== 'undefined') {
const $ = (s, r) => (r || document).querySelector(s);
const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
const GUEST_KEY = 'ft.guest.v1';
const LOCK_KEY = 'ft.lock.v1';
let state = null;
let view = 'home';
let txFilter = { q: '', type: 'all', category: 'all', account: 'all', month: '', method: 'all', from: '', to: '' };
let askAnswer = null;
let authUser = null;          // {uid,email} when signed in
let firebaseCtx = null;       // loaded SDK handles
let syncTimer = null;
let locked = false;
let lockTimer = null;

function defaultState() {
  return {
    version: 1,
    settings: { lang: 'ar', theme: 'dark', currency: 'EGP', monthStartDay: 1, rates: Object.assign({}, DEFAULT_RATES), autoLockMin: 5, lockEnabled: false },
    accounts: [{ id: 'cash', name: 'كاش', type: 'cash', currency: 'EGP', opening: 0 }],
    transactions: [], budgets: {}, goals: [], recurring: [], assets: [], liabilities: [], debts: [],
    customCategories: { expense: [], income: [] }, categoryEdits: {}, hiddenCategories: []
  };
}
function sanitizeState(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const s = defaultState();
  const str = (v, max) => typeof v === 'string' ? v.slice(0, max || 120) : '';
  const num = (v, max) => { const n = Number(v); return isFinite(n) && Math.abs(n) <= (max || 1e9) ? n : 0; };
  const arr = (v, max) => Array.isArray(v) ? v.slice(0, max || 5000) : [];
  if (raw.settings && typeof raw.settings === 'object') {
    const st = raw.settings;
    s.settings.lang = st.lang === 'en' ? 'en' : 'ar';
    s.settings.theme = st.theme === 'light' ? 'light' : 'dark';
    s.settings.currency = 'EGP'; // totals always in EGP
    s.settings.monthStartDay = Math.min(28, Math.max(1, parseInt(st.monthStartDay, 10) || 1));
    s.settings.autoLockMin = Math.min(120, Math.max(0, parseInt(st.autoLockMin, 10) || 0));
    s.settings.lockEnabled = st.lockEnabled === true;
    if (st.rates && typeof st.rates === 'object') for (const c of CURRENCIES) {
      const r = Number(st.rates[c]); if (isFinite(r) && r > 0 && r < 1e6) s.settings.rates[c] = r;
    }
  }
  s.accounts = arr(raw.accounts, 100).filter((a) => a && typeof a === 'object').map((a) => ({
    id: str(a.id, 40) || uid(), name: str(a.name, 60) || 'حساب',
    type: ACCOUNT_TYPES[a.type] ? a.type : 'cash',
    currency: CURRENCIES.includes(a.currency) ? a.currency : 'EGP', opening: num(a.opening)
  }));
  if (!s.accounts.length) s.accounts = defaultState().accounts;
  const accIds = new Set(s.accounts.map((a) => a.id));
  s.transactions = arr(raw.transactions, 20000).filter((t) => t && typeof t === 'object' && Number(t.amount) > 0).map((t) => ({
    id: str(t.id, 40) || uid(),
    type: ['expense', 'income', 'transfer'].includes(t.type) ? t.type : 'expense',
    amount: Math.min(1e9, Math.abs(num(t.amount))),
    currency: CURRENCIES.includes(t.currency) ? t.currency : 'EGP',
    category: str(t.category, 60) || 'other',
    merchant: str(t.merchant, 80), note: str(t.note, 200),
    date: /^\d{4}-\d{2}-\d{2}$/.test(t.date) ? t.date : todayISO(),
    paymentMethod: PAYMENT_METHODS[t.paymentMethod] ? t.paymentMethod : 'cash',
    accountId: accIds.has(t.accountId) ? t.accountId : s.accounts[0].id,
    toAccountId: accIds.has(t.toAccountId) ? t.toAccountId : '',
    toAmount: t.toAmount != null ? Math.abs(num(t.toAmount)) : null,
    source: ['voice', 'sms', 'manual', 'recurring', 'demo', 'debt', 'quick'].includes(t.source) ? t.source : 'manual'
  }));
  if (raw.budgets && typeof raw.budgets === 'object') for (const [k, v] of Object.entries(raw.budgets).slice(0, 100)) {
    const n = Number(v); if (isFinite(n) && n > 0 && n <= 1e9) s.budgets[str(k, 60)] = n;
  }
  s.goals = arr(raw.goals, 100).filter((g) => g && typeof g === 'object').map((g) => ({
    id: str(g.id, 40) || uid(), name: str(g.name, 80), target: Math.abs(num(g.target)),
    saved: Math.abs(num(g.saved)), currency: CURRENCIES.includes(g.currency) ? g.currency : 'EGP',
    deadline: /^\d{4}-\d{2}-\d{2}$/.test(g.deadline) ? g.deadline : ''
  }));
  s.recurring = arr(raw.recurring, 200).filter((r) => r && typeof r === 'object').map((r) => ({
    id: str(r.id, 40) || uid(), name: str(r.name, 80), amount: Math.abs(num(r.amount)),
    currency: CURRENCIES.includes(r.currency) ? r.currency : 'EGP',
    category: str(r.category, 60) || 'subscriptions',
    accountId: accIds.has(r.accountId) ? r.accountId : s.accounts[0].id,
    dueDay: Math.min(31, Math.max(1, parseInt(r.dueDay, 10) || 1)),
    kind: ['bill', 'subscription', 'installment'].includes(r.kind) ? r.kind : 'bill',
    lastPaidPeriod: str(r.lastPaidPeriod, 20)
  }));
  s.assets = arr(raw.assets, 100).filter((a) => a && typeof a === 'object').map((a) => {
    const currentValue = Math.abs(num(a.currentValue != null ? a.currentValue : a.value));
    return {
      id: str(a.id, 40) || uid(), name: str(a.name, 80),
      kind: ASSET_KINDS[a.kind] ? a.kind : 'other',
      grams: Math.abs(num(a.grams, 1e6)), pricePerGram: Math.abs(num(a.pricePerGram)),
      investedAmount: a.investedAmount != null ? Math.abs(num(a.investedAmount)) : null,
      currentValue, value: currentValue,
      currency: CURRENCIES.includes(a.currency) ? a.currency : 'EGP'
    };
  });
  s.liabilities = arr(raw.liabilities, 100).filter((l) => l && typeof l === 'object').map((l) => ({
    id: str(l.id, 40) || uid(), name: str(l.name, 80), remaining: Math.abs(num(l.remaining)),
    monthly: Math.abs(num(l.monthly)), currency: CURRENCIES.includes(l.currency) ? l.currency : 'EGP'
  }));
  if (raw.customCategories && typeof raw.customCategories === 'object') {
    for (const kind of ['expense', 'income']) {
      s.customCategories[kind] = arr(raw.customCategories[kind], 50)
        .filter((c) => c && typeof c === 'object' && str(c.name, 60))
        .map((c) => ({ id: str(c.id, 60) || ('custom_' + uid()), name: str(c.name, 60) }));
    }
  }
  s.debts = arr(raw.debts, 500).filter((d) => d && typeof d === 'object').map((d) => ({
    id: str(d.id, 40) || uid(), direction: d.direction === 'owed' ? 'owed' : 'owe',
    person: str(d.person, 80), amount: Math.abs(num(d.amount)),
    paidAmount: Math.min(Math.abs(num(d.amount)), Math.abs(num(d.paidAmount))),
    currency: CURRENCIES.includes(d.currency) ? d.currency : 'EGP',
    dueDate: /^\d{4}-\d{2}-\d{2}$/.test(d.dueDate) ? d.dueDate : '',
    note: str(d.note, 200)
  }));
  if (raw.categoryEdits && typeof raw.categoryEdits === 'object') {
    for (const [k, v] of Object.entries(raw.categoryEdits).slice(0, 100)) {
      if (typeof v === 'string' && v.trim()) s.categoryEdits[str(k, 60)] = str(v, 60);
    }
  }
  s.hiddenCategories = arr(raw.hiddenCategories, 100).filter((x) => typeof x === 'string')
    .map((x) => str(x, 60)).filter((x) => x && x !== 'other' && x !== 'other_income');
  return s;
}
function loadLocal(key) {
  try { const raw = localStorage.getItem(key); return raw ? sanitizeState(JSON.parse(raw)) : null; }
  catch (e) { return null; }
}
function currentKey() { return authUser ? 'ft.synced.' + authUser.uid : GUEST_KEY; }
function save() {
  try { localStorage.setItem(currentKey(), JSON.stringify(state)); } catch (e) { /* storage full */ }
  if (authUser && firebaseCtx) {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(syncToCloud, 800);
  }
}
function stripDemo(st) {
  const c = JSON.parse(JSON.stringify(st));
  c.transactions = (c.transactions || []).filter((x) => x.source !== 'demo');
  c.goals = (c.goals || []).filter((x) => x.source !== 'demo');
  return c;
}
async function syncToCloud() {
  if (!authUser || !firebaseCtx) return;
  try {
    const { db, doc, setDoc } = firebaseCtx;
    await setDoc(doc(db, 'users', authUser.uid, 'data', 'state'), {
      state: stripDemo(state), updatedAt: Date.now()
    });
  } catch (e) { toast(t('syncFail')); }
}
function mergeStates(local, cloud) {
  // Deterministic merge: union by id (cloud wins on same id), budgets cloud wins,
  // settings from cloud if it has data, else local. Documented in README.
  if (!cloud) return local;
  if (!local) return cloud;
  const union = (a, b) => { const m = new Map(); (a || []).forEach((x) => m.set(x.id, x)); (b || []).forEach((x) => m.set(x.id, x)); return [...m.values()]; };
  const merged = sanitizeState({
    settings: cloud.transactions.length || cloud.accounts.length > 1 ? cloud.settings : local.settings,
    accounts: union(local.accounts, cloud.accounts),
    transactions: union(local.transactions, cloud.transactions).filter((x) => x.source !== 'demo'),
    budgets: Object.assign({}, local.budgets, cloud.budgets),
    goals: union(local.goals, cloud.goals).filter((x) => x.source !== 'demo'),
    recurring: union(local.recurring, cloud.recurring),
    assets: union(local.assets, cloud.assets),
    liabilities: union(local.liabilities, cloud.liabilities),
    debts: union(local.debts, cloud.debts),
    categoryEdits: Object.assign({}, local.categoryEdits, cloud.categoryEdits),
    hiddenCategories: [...new Set([].concat(local.hiddenCategories || [], cloud.hiddenCategories || []))],
    customCategories: {
      expense: union(local.customCategories.expense, cloud.customCategories.expense),
      income: union(local.customCategories.income, cloud.customCategories.income)
    }
  });
  return merged || cloud;
}
const t = (k) => (I18N[state.settings.lang] || I18N.ar)[k] || I18N.ar[k] || k;
const lang = () => state.settings.lang;
const F = (n, cur) => fmt(n, cur || 'EGP', lang());
function catInfo(catId) {
  for (const type of ['expense', 'income']) { const c = categoriesFor(state, type).find((x) => x.id === catId); if (c) return c; }
  for (const list of [CATEGORIES.expense, CATEGORIES.income]) { const c = list.find((x) => x.id === catId); if (c) return c; }
  return { id: catId, ar: catLabel(state, catId, 'ar'), en: catLabel(state, catId, 'en'), icon: '🏷️', color: '#94a3b8' };
}
function allCats(type) { return categoriesFor(state, type); }
function toast(msg) {
  const el = $('#toast'); el.innerHTML = '<span></span>'; el.firstChild.textContent = msg;
  el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2600);
}
function applyThemeLang() {
  document.documentElement.lang = lang();
  document.documentElement.dir = lang() === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dataset.theme = state.settings.theme;
}
Object.assign(I18N.ar, {
  syncFail: 'تعذّرت المزامنة، بياناتك محفوظة على الجهاز وهتتزامن لما النت يرجع',
  login: 'تسجيل الدخول', loginTitle: 'أهلًا بيك في حسابك',
  loginSub: 'سجّل دخولك عشان بياناتك في حسابك تتزامن بين أجهزتك، أو كمّل كضيف وبياناتك هتفضل في متصفحك بس.',
  google: 'الدخول بحساب Google', email: 'البريد الإلكتروني', password: 'كلمة المرور',
  signIn: 'دخول', createAccount: 'إنشاء حساب', forgot: 'نسيت كلمة المرور؟',
  guest: 'المتابعة كضيف (بدون حساب)', or: 'أو',
  inAppBrowser: 'الدخول بـGoogle لا يعمل داخل متصفح فيسبوك/إنستجرام. استخدم البريد وكلمة المرور هنا، أو افتح الرابط في متصفح عادي.',
  syncSoon: 'المزامنة السحابية هتتفعل قريبًا. دلوقتي تقدر تستخدم التطبيق كضيف وبياناتك محفوظة في متصفحك.',
  authError: 'حصلت مشكلة في تسجيل الدخول. راجع البيانات وحاول تاني.',
  weakPassword: 'كلمة المرور لازم تكون 8 حروف على الأقل.',
  resetSent: 'لو البريد ده مسجل، هيوصلك رابط إعادة تعيين كلمة المرور.',
  signOut: 'تسجيل الخروج', signedInAs: 'مسجل دخول بـ', guestMode: 'وضع الضيف: البيانات في متصفحك فقط',
  deleteCloud: 'حذف بياناتي السحابية', deleteAccount: 'حذف الحساب نهائيًا',
  pinLock: 'قفل إضافي برقم سري (اختياري)', pinSet: 'تعيين الرقم السري', pinOff: 'إيقاف القفل',
  pinEnter: 'ادخل الرقم السري', pinWrong: 'رقم سري غلط', unlock: 'فتح',
  pinHint: 'قفل محلي على الجهاز ده بس، فوق حسابك. لو نسيته، الحل الوحيد مسح بيانات التطبيق من الجهاز.',
  wipe: 'مسح بيانات التطبيق من الجهاز', confirmWipe: 'متأكد؟ كل البيانات المحلية هتتمسح ومش هترجع.',
  importOk: 'تم الاستيراد ✅', importBad: 'الملف غير صالح أو كبير جدًا.',
  dueSoon: 'مستحق', today: 'النهاردة'
});
Object.assign(I18N.en, {
  syncFail: 'Sync failed; data is saved on this device and will sync when you are back online',
  login: 'Sign in', loginTitle: 'Welcome to Hesabak',
  loginSub: 'Sign in to sync your Hesabak data across devices, or continue as guest and keep data in this browser only.',
  google: 'Continue with Google', email: 'Email', password: 'Password',
  signIn: 'Sign in', createAccount: 'Create account', forgot: 'Forgot password?',
  guest: 'Continue as guest (no account)', or: 'or',
  inAppBrowser: 'Google sign-in does not work inside the Facebook/Instagram browser. Use email and password here, or open the link in a regular browser.',
  syncSoon: 'Cloud sync will be activated soon. For now you can use the app as a guest; data stays in your browser.',
  authError: 'Sign-in failed. Check your details and try again.',
  weakPassword: 'Password must be at least 8 characters.',
  resetSent: 'If that email is registered, a password reset link is on its way.',
  signOut: 'Sign out', signedInAs: 'Signed in as', guestMode: 'Guest mode: data stays in this browser',
  deleteCloud: 'Delete my cloud data', deleteAccount: 'Delete account permanently',
  pinLock: 'Extra PIN lock (optional)', pinSet: 'Set PIN', pinOff: 'Turn off lock',
  pinEnter: 'Enter your PIN', pinWrong: 'Wrong PIN', unlock: 'Unlock',
  pinHint: 'A local lock on this device only, on top of your account. If you forget it, the only recovery is wiping app data on this device.',
  wipe: 'Wipe app data on this device', confirmWipe: 'Are you sure? All local data will be erased permanently.',
  importOk: 'Imported ✅', importBad: 'Invalid or oversized file.',
  dueSoon: 'Due', today: 'today'
});

Object.assign(I18N.ar, {
  quickAdd: 'إضافة سريعة', quickHint: 'المبلغ، التصنيف، طريقة الدفع… واحفظ. أقل من 10 ثواني.',
  paymentMethod: 'طريقة الدفع', currentBalance: 'رصيدك الحالي', netSavings: 'صافي الادخار',
  vsLastMonth: 'مقارنة بالشهر اللي فات', moreThanLast: 'أكتر من الشهر اللي فات', lessThanLast: 'أقل من الشهر اللي فات',
  sameAsLast: 'زي الشهر اللي فات', newThisMonth: 'جديد الشهر ده',
  budgetWarn80: 'وصلت 80٪ من الحد', budgetOver: 'عدّيت الحد!',
  dueInDays: 'يستحق خلال', daysWord: 'يوم', overdue: 'متأخر', dueToday: 'يستحق النهاردة',
  reminders: 'تذكيرات الاستحقاق', deadline: 'الموعد النهائي', monthsLeft: 'شهر متبقي',
  saveMonthly: 'ادخر شهريًا', goalReached: 'وصلت للهدف 🎉', goalOverdue: 'الموعد عدّى ولسه فاضل',
  debts: 'الديون', iOwe: 'عليّا ديون', owedToMe: 'ليّا فلوس عند الناس', person: 'الشخص',
  debtTotalOwe: 'إجمالي اللي عليك', debtTotalOwed: 'إجمالي اللي ليك', settled: 'اتسدد ✅',
  recordPayment: 'تسجيل دفعة', paidSoFar: 'المدفوع', recordAsTx: 'سجّلها كمعاملة كمان',
  categoriesManage: 'إدارة التصنيفات', catDeleteNote: 'حذف تصنيف بينقل معاملاته لتصنيف «أخرى» تلقائيًا، ومش بيضيع أي بيانات.',
  fromDate: 'من تاريخ', toDate: 'إلى تاريخ', totalsInEgp: 'كل الإجماليات بالجنيه المصري',
  ratesEgp: 'أسعار الصرف: 1 وحدة = كام جنيه؟ (يدوي)', addDebt: 'إضافة دين', editCategory: 'تعديل التصنيف'
});
Object.assign(I18N.en, {
  quickAdd: 'Quick add', quickHint: 'Amount, category, payment method… save. Under 10 seconds.',
  paymentMethod: 'Payment method', currentBalance: 'Current balance', netSavings: 'Net savings',
  vsLastMonth: 'vs last month', moreThanLast: 'more than last month', lessThanLast: 'less than last month',
  sameAsLast: 'same as last month', newThisMonth: 'new this month',
  budgetWarn80: '80% of limit reached', budgetOver: 'Over the limit!',
  dueInDays: 'due in', daysWord: 'days', overdue: 'overdue', dueToday: 'due today',
  reminders: 'Due reminders', deadline: 'Deadline', monthsLeft: 'months left',
  saveMonthly: 'Save monthly', goalReached: 'Goal reached 🎉', goalOverdue: 'Deadline passed, still left',
  debts: 'Debts', iOwe: 'Money I owe', owedToMe: 'Money owed to me', person: 'Person',
  debtTotalOwe: 'Total you owe', debtTotalOwed: 'Total owed to you', settled: 'Settled ✅',
  recordPayment: 'Record payment', paidSoFar: 'Paid so far', recordAsTx: 'Also record as a transaction',
  categoriesManage: 'Manage categories', catDeleteNote: 'Deleting a category moves its transactions to “Other” automatically; no data is lost.',
  fromDate: 'From date', toDate: 'To date', totalsInEgp: 'All totals in Egyptian pounds',
  ratesEgp: 'Exchange rates: 1 unit = how many EGP? (manual)', addDebt: 'Add debt', editCategory: 'Edit category'
});

Object.assign(I18N.ar, {
  installTitle: '📲 ثبّت حسابك على موبايلك',
  installHint: 'ثبّته على الشاشة الرئيسية ويفتح زي تطبيق، أسرع ومن غير ما تدور على الرابط كل مرة. بيشتغل أوفلاين بعد أول تحميل.',
  installBtn: 'ثبّت التطبيق', installDismiss: 'مش دلوقتي',
  installApk: '🤖 حمّل نسخة أندرويد (APK)',
  installDone: 'اتثبّت حسابك ✅ هتلاقيه على الشاشة الرئيسية',
  installHelpTitle: 'تثبيت حسابك على جهازك',
  installIos: 'افتح الرابط ده في Safari على الآيفون.\nاضغط زرار المشاركة ⬆️ تحت الشاشة.\nاختار «إضافة إلى الشاشة الرئيسية».\nاضغط «إضافة» وهيظهر حسابك كتطبيق.',
  installAndroid: 'افتح الرابط ده في Chrome على موبايلك.\nاضغط ⋮ فوق الشاشة.\nاختار «تثبيت التطبيق» أو «الإضافة إلى الشاشة الرئيسية».\nأكّد التثبيت وهيظهر حسابك كتطبيق.',
  installDesktop: 'افتح الرابط ده في Chrome على الكمبيوتر.\nاضغط أيقونة التثبيت ⊕ في شريط العنوان.\nأو من قائمة ⋮ اختار «تثبيت حسابك».\nأكّد وهيتفتح كتطبيق مستقل.',
  installInApp: 'انت فاتح من متصفح فيسبوك/إنستجرام، والتثبيت مش بيشتغل منه.\nانسخ الرابط اللي تحت وافتحه في Chrome (أندرويد) أو Safari (آيفون).\nبعد ما يفتح هناك، اضغط «ثبّت التطبيق» وهيتثبّت على موبايلك.',
  copyLink: 'انسخ الرابط', linkCopied: 'اتنسخ الرابط ✅ الصقه في Chrome أو Safari',
  copyFail: 'معرفناش ننسخ تلقائيًا، انسخ الرابط ده بنفسك:'
});
Object.assign(I18N.en, {
  installTitle: '📲 Install Hesabak on your phone',
  installHint: 'Add it to your home screen and open it like an app — faster, no hunting for the link. Works offline after the first load.',
  installBtn: 'Install app', installDismiss: 'Not now',
  installApk: '🤖 Download Android app (APK)',
  installDone: 'Hesabak installed ✅ Find it on your home screen',
  installHelpTitle: 'Install Hesabak on your device',
  installIos: 'Open this link in Safari on your iPhone.\nTap the Share button ⬆️ at the bottom.\nChoose “Add to Home Screen”.\nTap “Add” and Hesabak appears as an app.',
  installAndroid: 'Open this link in Chrome on your phone.\nTap ⋮ at the top.\nChoose “Install app” or “Add to Home screen”.\nConfirm and Hesabak appears as an app.',
  installDesktop: 'Open this link in Chrome on your computer.\nClick the install icon ⊕ in the address bar.\nOr from the ⋮ menu choose “Install Hesabak”.\nConfirm and it opens as a standalone app.',
  installInApp: 'You are in the Facebook/Instagram browser, where installing does not work.\nCopy the link below and open it in Chrome (Android) or Safari (iPhone).\nOnce it opens there, tap “Install app” to add it to your phone.',
  copyLink: 'Copy link', linkCopied: 'Link copied ✅ Paste it in Chrome or Safari',
  copyFail: 'Could not copy automatically; copy this link yourself:'
});

Object.assign(I18N.ar, {
  stocks: 'أسهم / بورصة', fund: 'صندوق استثمار', investedAmount: 'المبلغ المستثمر (التكلفة)',
  currentValue: 'القيمة الحالية', profitLoss: 'المكسب / الخسارة', allocation: 'توزيع الثروة',
  bucketCash: 'كاش', bucketBank: 'بنك', bucketCardsWallets: 'كروت ومحافظ', bucketInvestments: 'استثمارات',
  bucketGold: 'ذهب', bucketOther: 'أصول أخرى', totalAssets: 'إجمالي الأصول',
  liquid: 'سيولة متاحة', investedBucket: 'مستثمر', otherBucket: 'أخرى', liquidity: 'السيولة مقابل الاستثمار',
  investmentsTotal: 'إجمالي الاستثمارات', manualValueNote: 'القيمة الحالية بتحدّثها بنفسك، مفيش أسعار بورصة لحظية.',
  editAsset: 'تعديل الأصل', addAsset: 'إضافة أصل / استثمار', ofTotal: 'من إجمالي الأصول'
});
Object.assign(I18N.en, {
  stocks: 'Stocks', fund: 'Investment fund', investedAmount: 'Invested amount (cost)',
  currentValue: 'Current value', profitLoss: 'Profit / loss', allocation: 'Wealth allocation',
  bucketCash: 'Cash', bucketBank: 'Bank', bucketCardsWallets: 'Cards & wallets', bucketInvestments: 'Investments',
  bucketGold: 'Gold', bucketOther: 'Other assets', totalAssets: 'Total assets',
  liquid: 'Liquid', investedBucket: 'Invested', otherBucket: 'Other', liquidity: 'Liquidity vs invested',
  investmentsTotal: 'Total investments', manualValueNote: 'You update the current value yourself; no live market prices.',
  editAsset: 'Edit asset', addAsset: 'Add asset / investment', ofTotal: 'of total assets'
});
function allocationHtml() {
  const wa = wealthAllocation(state);
  const inv = investmentSummary(state);
  const labels = { cash: t('bucketCash'), bank: t('bucketBank'), cardsWallets: t('bucketCardsWallets'),
    investments: t('bucketInvestments'), gold: t('bucketGold'), otherAssets: t('bucketOther') };
  const colors = { cash: '#22c55e', bank: '#38bdf8', cardsWallets: '#a855f7', investments: '#2dd4bf', gold: '#f59e0b', otherAssets: '#94a3b8' };
  const shown = wa.buckets.filter((x) => x.amount !== 0);
  let h = '<h3>🥧 ' + esc(t('allocation')) + '</h3>';
  if (!shown.length) return h + '<p class="muted">' + esc(t('emptyTitle')) + '</p>';
  h += '<div class="alloc-bar" role="img" aria-label="' + esc(t('allocation')) + '">' + shown.map((x) =>
    '<span style="width:' + Math.max(0, Math.min(100, x.pct)) + '%;background:' + colors[x.id] + '"></span>').join('') + '</div>';
  h += shown.map((x) => '<div class="list-row"><div class="main"><span class="dot" style="background:' + colors[x.id] + ';display:inline-block"></span> <strong>' +
    esc(labels[x.id]) + '</strong> <span class="muted small">' + Math.round(x.pct) + '٪ ' + esc(t('ofTotal')) + '</span></div>' +
    '<strong>' + esc(F(x.amount)) + '</strong></div>').join('');
  h += '<p><strong>' + esc(t('totalAssets')) + ': ' + esc(F(wa.totalAssets)) + '</strong>' +
    (wa.liabilities ? ' · ' + esc(t('liabilities')) + ': <strong class="out">−' + esc(F(wa.liabilities)) + '</strong>' : '') +
    ' · ' + esc(t('netWorth')) + ': <strong>' + esc(F(wa.netWorth)) + '</strong></p>';
  const liq = wa.liquidity;
  h += '<h3>💧 ' + esc(t('liquidity')) + '</h3><div class="kpi-row">' +
    '<div class="stat"><div class="label muted">' + esc(t('liquid')) + '</div><div class="value">' + esc(F(liq.liquid)) + '</div></div>' +
    '<div class="stat"><div class="label muted">' + esc(t('investedBucket')) + '</div><div class="value">' + esc(F(liq.invested)) + '</div></div>' +
    '<div class="stat"><div class="label muted">' + esc(t('otherBucket')) + '</div><div class="value">' + esc(F(liq.other)) + '</div></div></div>';
  if (inv.current || inv.invested != null) {
    h += '<p>' + esc(t('investmentsTotal')) + ': <strong>' + esc(F(inv.current)) + '</strong>' +
      (inv.pl != null ? ' · ' + esc(t('profitLoss')) + ': <strong class="' + (inv.pl >= 0 ? 'in' : 'out') + '">' +
        (inv.pl >= 0 ? '+' : '−') + esc(F(Math.abs(inv.pl))) + (inv.pct != null ? ' (' + Math.round(inv.pct) + '٪)' : '') + '</strong>' : '') +
      '</p><p class="muted small">' + esc(t('manualValueNote')) + '</p>';
  }
  return h;
}
function txRow(tx) {
  const c = catInfo(tx.category);
  const acc = state.accounts.find((a) => a.id === tx.accountId);
  const sign = tx.type === 'income' ? '+' : tx.type === 'expense' ? '−' : '⇄';
  const cls = tx.type === 'income' ? 'in' : tx.type === 'expense' ? 'out' : '';
  const title = tx.merchant || (tx.type === 'transfer' ? t('transfer') : catLabel(state, tx.category, lang()));
  return '<div class="tx"><div class="cat-ic" aria-hidden="true">' + esc(tx.type === 'transfer' ? '🔄' : c.icon) + '</div>' +
    '<div class="main"><div class="title">' + esc(title) + '</div>' +
    '<div class="meta">' + esc(catLabel(state, tx.category, lang())) + ' · ' + esc(tx.date) + (tx.type !== 'transfer' ? ' · ' + esc(methodLabel(tx.paymentMethod, lang())) : '') + (acc ? ' · ' + esc(acc.name) : '') + (tx.note ? ' · ' + esc(tx.note) : '') + '</div></div>' +
    '<div class="amt ' + cls + '">' + sign + ' ' + esc(F(tx.amount, tx.currency)) + '</div>' +
    '<button class="icon-btn" data-action="edit-tx" data-id="' + esc(tx.id) + '" aria-label="' + esc(t('edit')) + '">✏️</button></div>';
}
function donut(cats) {
  const total = cats.reduce((s, c) => s + c.total, 0);
  if (!total) return '<p class="muted">' + esc(t('emptyTitle')) + '</p>';
  let acc = 0; const R = 70, CIRC = 2 * Math.PI * R;
  const segs = cats.map((c) => {
    const frac = c.total / total;
    const seg = '<circle cx="90" cy="90" r="' + R + '" fill="none" stroke="' + esc(catInfo(c.category).color) +
      '" stroke-width="26" stroke-dasharray="' + (frac * CIRC).toFixed(1) + ' ' + CIRC.toFixed(1) +
      '" stroke-dashoffset="' + (-acc * CIRC).toFixed(1) + '" transform="rotate(-90 90 90)"/>';
    acc += frac; return seg;
  }).join('');
  const legend = cats.map((c) => '<div class="li"><span class="dot" style="background:' + esc(catInfo(c.category).color) + '"></span>' +
    '<span style="flex:1">' + esc(catLabel(state, c.category, lang())) + '</span><strong>' + esc(F(c.total)) + '</strong></div>').join('');
  return '<div class="donut-wrap"><svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="' + esc(t('byCategory')) + '">' + segs +
    '<text x="90" y="86" text-anchor="middle" fill="currentColor" font-size="15" font-weight="800">' + esc(F(total)) + '</text>' +
    '<text x="90" y="108" text-anchor="middle" fill="currentColor" font-size="11" opacity=".7">' + esc(t('monthExpense')) + '</text></svg>' +
    '<div class="legend">' + legend + '</div></div>';
}
function bars6() {
  const months = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 15);
    const range = periodRange(todayISO(d), state.settings.monthStartDay);
    months.push({ label: d.toLocaleDateString(lang() === 'ar' ? 'ar-EG' : 'en-US', { month: 'short' }),
      inc: sumTx(state, range, 'income'), exp: sumTx(state, range, 'expense') });
  }
  const max = Math.max(1, ...months.map((m) => Math.max(m.inc, m.exp)));
  return '<div class="bars">' + months.map((m) =>
    '<div class="bar-col"><div class="bar-pair">' +
    '<div class="bar inc" style="height:' + Math.max(2, m.inc / max * 110) + 'px" title="' + esc(F(m.inc)) + '"></div>' +
    '<div class="bar exp" style="height:' + Math.max(2, m.exp / max * 110) + 'px" title="' + esc(F(m.exp)) + '"></div></div>' +
    '<div class="bl">' + esc(m.label) + '</div></div>').join('') + '</div>' +
    '<p class="small muted">🟢 ' + esc(t('income')) + ' · 🔴 ' + esc(t('expense')) + '</p>';
}
function upcomingList() {
  return state.recurring.map((r) => Object.assign({}, r, recurringStatus(r), { daysLeft: recurringStatus(r).daysUntil }))
    .sort((a, b) => a.daysUntil - b.daysUntil);
}
function compareChip(cmp, invert) {
  // invert=true for expenses (more = bad/red)
  if (cmp.pct == null) return cmp.current === 0
    ? '<span class="cmp neutral">' + esc(t('sameAsLast')) + '</span>'
    : '<span class="cmp neutral">' + esc(t('newThisMonth')) + '</span>';
  if (cmp.diff === 0) return '<span class="cmp neutral">0٪ · ' + esc(t('sameAsLast')) + '</span>';
  const up = cmp.diff > 0;
  const good = invert ? !up : up;
  return '<span class="cmp ' + (good ? 'good' : 'bad') + '">' + (up ? '▲' : '▼') + ' ' +
    Math.abs(Math.round(cmp.pct)) + '٪ (' + esc(F(Math.abs(cmp.diff))) + ') ' +
    esc(up ? t('moreThanLast') : t('lessThanLast')) + '</span>';
}

/* ---------- PWA install UI ---------- */
let deferredInstallPrompt = null;
let installAccepted = false;
function isStandalone() {
  const media = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(display-mode: standalone)').matches : false;
  return isStandaloneDisplay(media, typeof navigator !== 'undefined' ? navigator.standalone : false);
}
function installCardHtml(context) {
  if (isStandalone() || installAccepted) return '';
  if (context === 'home') {
    let snooze = 0;
    try { snooze = Number(localStorage.getItem('ft.installSnoozeUntil')) || 0; } catch (e) { /* storage unavailable */ }
    if (installSnoozed(snooze)) return '';
  }
  return '<section class="card install-card"><div class="row">' +
    '<img class="install-ic" src="icon-192.png" alt="">' +
    '<div style="flex:1;min-width:0"><h2 style="margin:0">' + esc(t('installTitle')) + '</h2>' +
    '<p class="muted small" style="margin:4px 0 0">' + esc(t('installHint')) + '</p></div></div>' +
    '<div class="row" style="margin-top:12px"><button class="btn" style="flex:1" data-action="install-app">' + esc(t('installBtn')) + '</button>' +
    (context === 'home'
      ? '<button class="btn ghost" data-action="install-dismiss">' + esc(t('installDismiss')) + '</button>' : '') +
    '</div>' +
    '<div class="row" style="margin-top:8px"><a class="btn ghost" style="flex:1;text-align:center;text-decoration:none" href="https://github.com/OmarGabo83/Finance-Tracker/releases/download/v1.0.0/Hesabak.apk" rel="noopener">' + esc(t('installApk')) + '</a></div>' +
    '</section>';
}
function openInstallHelp() {
  const platform = installPlatform(navigator.userAgent, navigator.maxTouchPoints);
  const key = platform === 'ios' ? 'installIos' : platform === 'android' ? 'installAndroid'
    : platform === 'inapp' ? 'installInApp' : 'installDesktop';
  const steps = t(key).split('\n').map((line) => '<li>' + esc(line) + '</li>').join('');
  openModal('<h2>' + esc(t('installHelpTitle')) + '</h2>' +
    '<ol class="install-steps">' + steps + '</ol>' +
    '<label for="install-link">' + esc(t('copyLink')) + '</label>' +
    '<input type="text" id="install-link" readonly value="' + esc(location.href) + '">' +
    '<div class="row" style="margin-top:14px"><button class="btn" style="flex:1" data-action="install-copy">' + esc(t('copyLink')) + '</button>' +
    '<button class="btn secondary" data-action="close-modal">' + esc(t('cancel')) + '</button></div>');
}
async function installApp() {
  if (deferredInstallPrompt) {
    const promptEvent = deferredInstallPrompt;
    deferredInstallPrompt = null;
    try {
      promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice && choice.outcome === 'accepted') { installAccepted = true; render(); }
      else openInstallHelp();
    } catch (e) { openInstallHelp(); }
    return;
  }
  openInstallHelp();
}
async function copyInstallLink() {
  const link = location.href;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(link);
    else throw new Error('no clipboard');
    toast(t('linkCopied'));
  } catch (e) {
    const input = document.getElementById('install-link');
    if (input) { input.focus(); input.select(); }
    toast(t('copyFail'));
  }
}
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (state && !locked && localStorage.getItem('ft.seen')) render();
});
window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  installAccepted = true;
  toast(t('installDone'));
  if (state && !locked && localStorage.getItem('ft.seen')) render();
});

function viewHome() {
  const range = periodRange(todayISO(), state.settings.monthStartDay);
  const income = sumTx(state, range, 'income'), spent = sumTx(state, range, 'expense');
  const rate = income > 0 ? Math.max(0, Math.round((income - spent) / income * 100)) : 0;
  const cats = categoryTotals(state, range);
  const merchants = merchantTotals(state, range).slice(0, 5);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const upcoming = upcomingList().filter((r) => !r.paid).slice(0, 4);
  const voiceSupported = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  const cmp = monthComparison(state, todayISO());
  const balanceNow = netWorth(state).accounts;
  const reminders = upcomingList().filter((r) => r.remind);
  let h = '<section class="card hero"><p class="muted" style="margin:0">' + esc(range.start) + ' ← ' + esc(range.end) +
    ' · ' + esc(t('totalsInEgp')) + '</p>' +
    '<div class="hero-balance"><div class="label">' + esc(t('currentBalance')) + '</div>' +
    '<div class="value big-num">' + esc(F(balanceNow)) + '</div></div>' +
    '<div class="hero-grid">' +
    '<div class="stat"><div class="label">' + esc(t('monthIncome')) + '</div><div class="value in">' + esc(F(income)) + '</div>' + compareChip(cmp.income, false) + '</div>' +
    '<div class="stat"><div class="label">' + esc(t('monthExpense')) + '</div><div class="value out">' + esc(F(spent)) + '</div>' + compareChip(cmp.expense, true) + '</div>' +
    '<div class="stat"><div class="label">' + esc(t('netSavings')) + '</div><div class="value ' + (income - spent >= 0 ? 'in' : 'out') + '">' + esc(F(income - spent)) + '</div>' + compareChip(cmp.net, false) + '</div>' +
    '<div class="stat"><div class="label">' + esc(t('savingsRate')) + '</div><div class="value">' + rate + '٪</div></div>' +
    '</div><p class="muted small" style="margin:10px 0 0">' + esc(t('vsLastMonth')) + ': ' +
    esc(t('monthIncome')) + ' ' + esc(F(cmp.income.previous)) + ' · ' + esc(t('monthExpense')) + ' ' + esc(F(cmp.expense.previous)) + '</p></section>';
  h += installCardHtml('home');
  h += '<section class="card quick-card"><div class="row"><div style="flex:1"><h2 style="margin:0">⚡ ' + esc(t('quickAdd')) + '</h2>' +
    '<p class="muted small" style="margin:4px 0 0">' + esc(t('quickHint')) + '</p></div>' +
    '<button class="quick-plus" data-action="quick-add" aria-label="' + esc(t('quickAdd')) + '">＋</button></div>' +
    '<div class="row" style="margin-top:12px"><button class="btn out-btn" style="flex:1" data-action="quick-add" data-type="expense">− ' + esc(t('expense')) + '</button>' +
    '<button class="btn" style="flex:1" data-action="quick-add" data-type="income">＋ ' + esc(t('income')) + '</button></div></section>';
  if (reminders.length) {
    h += '<section class="card reminder-card"><h2>⏰ ' + esc(t('reminders')) + '</h2>' + reminders.map((r) =>
      '<div class="list-row"><div class="main"><strong>' + esc(r.name) + '</strong> ' +
      '<span class="badge ' + (r.daysUntil < 0 ? 'over' : 'warn') + '">' +
      esc(r.daysUntil < 0 ? t('overdue') : r.daysUntil === 0 ? t('dueToday') : t('dueInDays') + ' ' + r.daysUntil + ' ' + t('daysWord')) +
      '</span><div class="meta muted small">' + esc(r.dueDate) + ' · ' + esc(catLabel(state, r.category, lang())) + '</div></div>' +
      '<strong>' + esc(F(r.amount, r.currency)) + '</strong>' +
      '<button class="btn small-btn" data-action="pay-recurring" data-id="' + esc(r.id) + '">' + esc(t('markPaid')) + '</button></div>').join('') + '</section>';
  }
  h += '<details class="card voice-box"><summary><strong>🎙️ ' + esc(t('voiceTitle')) + ' · 💬 ' + esc(t('smsTitle')) + '</strong></summary><h2 style="margin-top:14px">🎙️ ' + esc(t('voiceTitle')) + '</h2>' +
    (voiceSupported
      ? '<button class="mic" id="mic-btn" data-action="voice" aria-label="' + esc(t('voiceTitle')) + '">🎙️</button>' +
        '<p class="transcript" id="transcript"></p><p class="muted small">' + esc(t('voiceHint')) + '</p>'
      : '<p class="notice">' + esc(t('voiceUnsupported')) + '</p>') +
    '<form id="smart-form" class="row" style="margin-top:12px"><input type="text" id="smart-input" style="flex:1" placeholder="' + esc(t('smartPlaceholder')) + '" aria-label="' + esc(t('smartPlaceholder')) + '">' +
    '<button class="btn" type="submit">' + esc(t('parse')) + '</button></form>' +
    '<h2 style="margin-top:18px">💬 ' + esc(t('smsTitle')) + '</h2><p class="muted small">' + esc(t('smsHint')) + '</p>' +
    '<label for="sms-input">' + esc(t('smsTitle')) + '</label><textarea id="sms-input" placeholder="' + esc(t('smsPlaceholder')) + '"></textarea>' +
    '<div class="row" style="margin-top:10px"><button class="btn secondary" data-action="parse-sms">' + esc(t('smsParse')) + '</button></div></details>';
  if (!state.transactions.length) {
    h += '<section class="card empty"><div class="big">🧾</div><h2>' + esc(t('emptyTitle')) + '</h2><p>' + esc(t('emptyHint')) + '</p>' +
      '<button class="btn secondary" data-action="demo">' + esc(t('demo')) + '</button></section>';
  }
  if (upcoming.length) {
    h += '<section class="card"><h2>⏰ ' + esc(t('upcoming')) + '</h2>' + upcoming.map((r) =>
      '<div class="list-row"><div class="main"><strong>' + esc(r.name) + '</strong> <span class="badge ' + (r.daysLeft <= 3 ? 'warn' : '') + '">' +
      esc(r.dueDate) + '</span><div class="meta muted small">' + esc(catLabel(state, r.category, lang())) + '</div></div>' +
      '<strong>' + esc(F(r.amount, r.currency)) + '</strong>' +
      '<button class="btn small-btn" data-action="pay-recurring" data-id="' + esc(r.id) + '">' + esc(t('markPaid')) + '</button></div>').join('') + '</section>';
  }
  h += '<div class="grid cols2"><section class="card"><h2>' + esc(t('byCategory')) + '</h2>' + donut(cats) + '</section>' +
    '<section class="card"><h2>' + esc(t('last6')) + '</h2>' + bars6() + '</section></div>';
  if (merchants.length) {
    h += '<section class="card"><h2>🏪 ' + esc(t('topMerchants')) + '</h2>' + merchants.map((m) =>
      '<div class="list-row"><div class="main"><strong>' + esc(m.merchant) + '</strong></div><strong>' + esc(F(m.total)) + '</strong></div>').join('') + '</section>';
  }
  h += '<section class="card"><div class="row"><h2 style="flex:1;margin:0">' + esc(t('recent')) + '</h2>' +
    '<button class="btn ghost small-btn" data-action="nav" data-view="transactions">' + esc(t('seeAll')) + '</button></div>' +
    (recent.length ? recent.map(txRow).join('') : '<p class="muted">' + esc(t('emptyTitle')) + '</p>') + '</section>';
  return h;
}
function viewTransactions() {
  const cats = allCats('expense').concat(allCats('income'));
  let list = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date));
  if (txFilter.q) { const q = txFilter.q.toLowerCase(); list = list.filter((x) => (x.merchant + ' ' + x.note).toLowerCase().includes(q)); }
  if (txFilter.type !== 'all') list = list.filter((x) => x.type === txFilter.type);
  if (txFilter.category !== 'all') list = list.filter((x) => x.category === txFilter.category);
  if (txFilter.account !== 'all') list = list.filter((x) => x.accountId === txFilter.account);
  if (txFilter.month) list = list.filter((x) => x.date.startsWith(txFilter.month));
  if (txFilter.method !== 'all') list = list.filter((x) => (x.paymentMethod || 'cash') === txFilter.method);
  if (txFilter.from) list = list.filter((x) => x.date >= txFilter.from);
  if (txFilter.to) list = list.filter((x) => x.date <= txFilter.to);
  return '<section class="card"><h2>' + esc(t('transactions')) + '</h2><div class="filters">' +
    '<div class="search-cell"><label for="f-q">' + esc(t('search')) + '</label><input type="search" id="f-q" value="' + esc(txFilter.q) + '"></div>' +
    '<div><label for="f-type">' + esc(t('type')) + '</label><select id="f-type">' +
      ['all', 'expense', 'income', 'transfer'].map((v) => '<option value="' + v + '"' + (txFilter.type === v ? ' selected' : '') + '>' + esc(v === 'all' ? t('all') : t(v)) + '</option>').join('') + '</select></div>' +
    '<div><label for="f-cat">' + esc(t('category')) + '</label><select id="f-cat"><option value="all">' + esc(t('all')) + '</option>' +
      cats.map((c) => '<option value="' + esc(c.id) + '"' + (txFilter.category === c.id ? ' selected' : '') + '>' + esc(c[lang()] || c.ar) + '</option>').join('') + '</select></div>' +
    '<div><label for="f-acc">' + esc(t('account')) + '</label><select id="f-acc"><option value="all">' + esc(t('all')) + '</option>' +
      state.accounts.map((a) => '<option value="' + esc(a.id) + '"' + (txFilter.account === a.id ? ' selected' : '') + '>' + esc(a.name) + '</option>').join('') + '</select></div>' +
    '<div><label for="f-method">' + esc(t('paymentMethod')) + '</label><select id="f-method"><option value="all">' + esc(t('all')) + '</option>' +
      Object.keys(PAYMENT_METHODS).map((m) => '<option value="' + m + '"' + (txFilter.method === m ? ' selected' : '') + '>' + esc(PAYMENT_METHODS[m].icon + ' ' + methodLabel(m, lang())) + '</option>').join('') + '</select></div>' +
    '</div><div class="filters" style="margin-top:4px">' +
    '<div><label for="f-from">' + esc(t('fromDate')) + '</label><input type="date" id="f-from" value="' + esc(txFilter.from) + '"></div>' +
    '<div><label for="f-to">' + esc(t('toDate')) + '</label><input type="date" id="f-to" value="' + esc(txFilter.to) + '"></div>' +
    '<div><label for="f-month">' + esc(t('date')) + ' (YYYY-MM)</label><input type="text" id="f-month" inputmode="numeric" placeholder="YYYY-MM" value="' + esc(txFilter.month) + '"></div></div>' +
    '<div style="margin-top:14px">' + (list.length ? list.map(txRow).join('') : '<p class="muted">' + esc(t('emptyTitle')) + '</p>') + '</div></section>';
}
function viewAsk() {
  const presets = lang() === 'ar'
    ? ['صرفت كام الشهر ده؟', 'أكتر تصنيف صرفت فيه؟', 'فاضل كام في ميزانية الأكل؟', 'دخلي الشهر ده كام؟', 'قارن بالشهر اللي فات', 'صافي ثروتي كام؟', 'استثماراتي كام؟', 'توزيع فلوسي إيه؟']
    : ['How much did I spend this month?', 'What is my top category?', 'How much is left in my food budget?', 'What is my income this month?', 'Compare with last month', 'What is my net worth?', 'How are my investments?', 'Show my allocation'];
  let h = '<section class="card"><h2>🤖 ' + esc(t('askTitle')) + '</h2><p class="muted">' + esc(t('askHint')) + '</p>' +
    '<div class="chips">' + presets.map((p) => '<button class="chip" data-action="ask-preset" data-q="' + esc(p) + '">' + esc(p) + '</button>').join('') + '</div>' +
    '<form id="ask-form" class="row"><input type="text" id="ask-input" style="flex:1" placeholder="' + esc(t('askPlaceholder')) + '" aria-label="' + esc(t('askTitle')) + '">' +
    '<button class="btn" type="submit">' + esc(t('askBtn')) + '</button></form>';
  if (askAnswer) {
    const max = Math.max(1, ...(askAnswer.breakdown || []).map((b) => Math.abs(b.amount)));
    h += '<div class="notice" style="margin-top:16px"><p class="answer">' + esc(askAnswer.text) + '</p>' +
      (askAnswer.breakdown && askAnswer.breakdown.length
        ? '<div class="breakdown">' + askAnswer.breakdown.map((b) =>
            '<div class="li"><span style="min-width:90px">' + esc(b.label) + '</span><div class="bar-track"><div class="bar-fill" style="width:' + Math.round(Math.abs(b.amount) / max * 100) + '%"></div></div><strong>' + esc(F(b.amount)) + '</strong></div>').join('') + '</div>'
        : '') + '</div>';
  }
  return h + '</section>';
}
function viewPlan() {
  const range = periodRange(todayISO(), state.settings.monthStartDay);
  const cats = categoryTotals(state, range);
  let h = '<section class="card"><h2>🎯 ' + esc(t('budgets')) + '</h2>';
  h += allCats('expense').map((c) => {
    const budget = state.budgets[c.id];
    const used = (cats.find((x) => x.category === c.id) || {}).total || 0;
    const bs = budgetState(used, budget);
    const pct = Math.min(100, bs.pct);
    const cls = bs.state === 'over' ? 'over' : bs.state === 'warn' ? 'warn' : '';
    return '<div class="list-row"><div class="main"><strong>' + esc(c.icon) + ' ' + esc(c[lang()] || c.ar) + '</strong>' +
      (budget ? ' <span class="badge ' + cls + '">' + esc(bs.state === 'over' ? '🚨 ' + t('budgetOver') + ' ' + F(used - budget) : bs.state === 'warn' ? '⚠️ ' + t('budgetWarn80') + ' · ' + t('remaining') + ' ' + F(budget - used) : t('remaining') + ' ' + F(budget - used)) + '</span>' : '') +
      '<div class="muted small">' + esc(t('spentOf')) + ' ' + esc(F(used)) + (budget ? ' ' + esc(t('of')) + ' ' + esc(F(budget)) : '') + '</div>' +
      (budget ? '<div class="progress ' + cls + '"><i style="width:' + pct + '%"></i></div>' : '') + '</div>' +
      '<button class="btn ghost small-btn" data-action="edit-budget" data-id="' + esc(c.id) + '">' + esc(budget ? t('edit') : t('add')) + '</button></div>';
  }).join('') + '</section>';
  h += '<section class="card"><div class="row"><h2 style="flex:1;margin:0">🏦 ' + esc(t('goals')) + '</h2>' +
    '<button class="btn small-btn" data-action="add-goal">' + esc(t('add')) + '</button></div>' +
    (state.goals.length ? state.goals.map((g) => {
      const gp = goalPlan(g, todayISO());
      const pct = gp.pct;
      const planLine = gp.status === 'reached' ? t('goalReached')
        : gp.status === 'overdue' ? t('goalOverdue') + ' ' + F(gp.remaining, g.currency)
        : gp.monthly != null ? t('saveMonthly') + ': ' + F(Math.ceil(gp.monthly), g.currency) + ' · ' + gp.monthsLeft + ' ' + t('monthsLeft') + ' · ' + t('deadline') + ' ' + g.deadline
        : t('remaining') + ' ' + F(gp.remaining, g.currency);
      return '<div class="list-row"><div class="main"><strong>' + esc(g.name) + '</strong>' +
        '<div class="muted small">' + esc(F(g.saved, g.currency)) + ' / ' + esc(F(g.target, g.currency)) + ' (' + Math.round(pct) + '٪)</div>' +
        '<div class="small"><strong>' + esc(planLine) + '</strong></div>' +
        '<div class="progress"><i style="width:' + pct + '%"></i></div></div>' +
        '<button class="icon-btn" data-action="edit-goal" data-id="' + esc(g.id) + '" aria-label="' + esc(t('edit')) + '">✏️</button>' +
        '<button class="btn ghost small-btn" data-action="contribute" data-id="' + esc(g.id) + '">' + esc(t('contribute')) + '</button>' +
        '<button class="icon-btn" data-action="del-goal" data-id="' + esc(g.id) + '" aria-label="' + esc(t('del')) + '">🗑️</button></div>';
    }).join('') : '<p class="muted">' + esc(t('emptyTitle')) + '</p>') + '</section>';
  h += '<section class="card"><div class="row"><h2 style="flex:1;margin:0">🔁 ' + esc(t('recurring')) + '</h2>' +
    '<button class="btn small-btn" data-action="add-recurring">' + esc(t('add')) + '</button></div>' +
    (state.recurring.length ? upcomingList().map((r) =>
      '<div class="list-row"><div class="main"><strong>' + esc(r.name) + '</strong> ' +
      (r.paid ? '<span class="badge ok">' + esc(t('paid')) + ' ✅</span>' : '<span class="badge ' + (r.daysUntil < 0 ? 'over' : r.daysUntil <= 3 ? 'warn' : '') + '">' + esc(r.daysUntil < 0 ? '🚨 ' + t('overdue') : r.daysUntil === 0 ? t('dueToday') : r.daysUntil <= 3 ? '⏰ ' + t('dueInDays') + ' ' + r.daysUntil + ' ' + t('daysWord') : t('dueSoon') + ' ' + r.dueDate) + '</span>') +
      '<div class="muted small">' + esc(catLabel(state, r.category, lang())) + '</div></div>' +
      '<strong>' + esc(F(r.amount, r.currency)) + '</strong>' +
      (r.paid ? '' : '<button class="btn small-btn" data-action="pay-recurring" data-id="' + esc(r.id) + '">' + esc(t('markPaid')) + '</button>') +
      '<button class="icon-btn" data-action="del-recurring" data-id="' + esc(r.id) + '" aria-label="' + esc(t('del')) + '">🗑️</button></div>').join('')
      : '<p class="muted">' + esc(t('emptyTitle')) + '</p>') + '</section>';
  h += '<section class="card">' + allocationHtml() + '</section>';
  const dt = debtTotals(state);
  const debtRow = (d) => {
    const rem = debtRemaining(d);
    return '<div class="list-row"><div class="main"><strong>' + esc(d.person) + '</strong> ' +
      (rem <= 0 ? '<span class="badge ok">' + esc(t('settled')) + '</span>' : '') +
      '<div class="muted small">' + esc(t('paidSoFar')) + ' ' + esc(F(d.paidAmount || 0, d.currency)) + ' / ' + esc(F(d.amount, d.currency)) +
      (d.dueDate ? ' · ' + esc(t('deadline')) + ' ' + esc(d.dueDate) : '') + (d.note ? ' · ' + esc(d.note) : '') + '</div></div>' +
      '<strong class="' + (d.direction === 'owe' ? 'out' : 'in') + '">' + esc(F(rem, d.currency)) + '</strong>' +
      (rem > 0 ? '<button class="btn small-btn" data-action="debt-pay" data-id="' + esc(d.id) + '">' + esc(t('recordPayment')) + '</button>' : '') +
      '<button class="icon-btn" data-action="edit-debt" data-id="' + esc(d.id) + '" aria-label="' + esc(t('edit')) + '">✏️</button>' +
      '<button class="icon-btn" data-action="del-debt" data-id="' + esc(d.id) + '" aria-label="' + esc(t('del')) + '">🗑️</button></div>';
  };
  h += '<section class="card"><div class="row"><h2 style="flex:1;margin:0">🤝 ' + esc(t('debts')) + '</h2>' +
    '<button class="btn small-btn" data-action="add-debt">' + esc(t('addDebt')) + '</button></div>' +
    '<div class="kpi-row"><div class="stat"><div class="label muted">' + esc(t('debtTotalOwe')) + '</div><div class="value out">' + esc(F(dt.owe)) + '</div></div>' +
    '<div class="stat"><div class="label muted">' + esc(t('debtTotalOwed')) + '</div><div class="value in">' + esc(F(dt.owed)) + '</div></div></div>' +
    '<h3>' + esc(t('iOwe')) + '</h3>' +
    (state.debts.filter((d) => d.direction === 'owe').length ? state.debts.filter((d) => d.direction === 'owe').map(debtRow).join('') : '<p class="muted">' + esc(t('emptyTitle')) + '</p>') +
    '<h3>' + esc(t('owedToMe')) + '</h3>' +
    (state.debts.filter((d) => d.direction === 'owed').length ? state.debts.filter((d) => d.direction === 'owed').map(debtRow).join('') : '<p class="muted">' + esc(t('emptyTitle')) + '</p>') +
    '</section>';
  const catManage = (type) => allCats(type).map((c) =>
    '<div class="list-row"><div class="main"><strong>' + esc(c.icon || '🏷️') + ' ' + esc(catLabel(state, c.id, lang())) + '</strong></div>' +
    '<button class="icon-btn" data-action="edit-category" data-id="' + esc(c.id) + '" data-type="' + type + '" aria-label="' + esc(t('edit')) + '">✏️</button>' +
    ((c.id !== 'other' && c.id !== 'other_income')
      ? '<button class="icon-btn" data-action="del-category" data-id="' + esc(c.id) + '" data-type="' + type + '" aria-label="' + esc(t('del')) + '">🗑️</button>' : '') +
    '</div>').join('');
  h += '<section class="card"><h2>🏷️ ' + esc(t('categoriesManage')) + '</h2>' +
    '<p class="muted small">' + esc(t('catDeleteNote')) + '</p>' +
    '<h3>' + esc(t('expense')) + '</h3>' + catManage('expense') +
    '<div class="row" style="margin:10px 0"><input type="text" id="new-cat-expense" style="flex:1" maxlength="60" placeholder="' + esc(t('customCategory')) + '" aria-label="' + esc(t('customCategory')) + '">' +
    '<button class="btn ghost small-btn" data-action="add-category-manage" data-type="expense">' + esc(t('addCategory')) + '</button></div>' +
    '<h3>' + esc(t('income')) + '</h3>' + catManage('income') +
    '<div class="row" style="margin:10px 0"><input type="text" id="new-cat-income" style="flex:1" maxlength="60" placeholder="' + esc(t('customCategory')) + '" aria-label="' + esc(t('customCategory')) + '">' +
    '<button class="btn ghost small-btn" data-action="add-category-manage" data-type="income">' + esc(t('addCategory')) + '</button></div></section>';
  return h;
}
function viewMore() {
  const nw = netWorth(state);
  let h = '<section class="card"><div class="row"><h2 style="flex:1;margin:0">👛 ' + esc(t('accounts')) + '</h2>' +
    '<button class="btn small-btn" data-action="add-account">' + esc(t('add')) + '</button></div>' +
    state.accounts.map((a) => '<div class="list-row"><div class="main"><strong>' + esc(ACCOUNT_TYPES[a.type].icon) + ' ' + esc(a.name) + '</strong>' +
      '<div class="muted small">' + esc(ACCOUNT_TYPES[a.type][lang()]) + ' · ' + esc(a.currency) + '</div></div>' +
      '<strong>' + esc(F(accountBalance(state, a), a.currency)) + '</strong>' +
      '<button class="icon-btn" data-action="edit-account" data-id="' + esc(a.id) + '" aria-label="' + esc(t('edit')) + '">✏️</button></div>').join('') +
    '<p><strong>' + esc(t('totalBalance')) + ': ' + esc(F(nw.accounts)) + '</strong></p></section>';
  h += '<section class="card"><h2>💎 ' + esc(t('netWorth')) + ': ' + esc(F(nw.total)) + '</h2>' +
    '<div class="kpi-row"><div class="stat"><div class="label muted">' + esc(t('totalBalance')) + '</div><div class="value">' + esc(F(nw.accounts)) + '</div></div>' +
    '<div class="stat"><div class="label muted">' + esc(t('assets')) + '</div><div class="value">' + esc(F(nw.assets)) + '</div></div>' +
    '<div class="stat"><div class="label muted">' + esc(t('liabilities')) + '</div><div class="value">' + esc(F(nw.liabilities)) + '</div></div></div>' +
    allocationHtml() +
    '<h3>' + esc(t('assets')) + '</h3>' +
    (state.assets.length ? state.assets.map((a) => {
      const v = assetCurrentValue(a);
      const pl = assetProfitLoss(a);
      const kindInfo = ASSET_KINDS[a.kind] || ASSET_KINDS.other;
      const detail = a.kind === 'gold'
        ? t('gold') + ' · ' + a.grams + ' × ' + F(a.pricePerGram, a.currency)
        : kindInfo[lang()] + (pl ? ' · ' + t('investedAmount') + ' ' + F(pl.invested, a.currency) : '');
      return '<div class="list-row"><div class="main"><strong>' + esc(kindInfo.icon) + ' ' + esc(a.name) + '</strong><div class="muted small">' +
        esc(detail) +
        (pl ? ' · <span class="' + (pl.pl >= 0 ? 'in' : 'out') + '">' + esc(t('profitLoss')) + ' ' + (pl.pl >= 0 ? '+' : '−') + esc(F(Math.abs(pl.pl), a.currency)) + (pl.pct != null ? ' (' + Math.round(pl.pct) + '٪)' : '') + '</span>' : '') +
        '</div></div><strong>' + esc(F(v, a.currency)) + '</strong>' +
        '<button class="icon-btn" data-action="edit-asset" data-id="' + esc(a.id) + '" aria-label="' + esc(t('edit')) + '">✏️</button>' +
        '<button class="icon-btn" data-action="del-asset" data-id="' + esc(a.id) + '" aria-label="' + esc(t('del')) + '">🗑️</button></div>';
    }).join('') : '<p class="muted">' + esc(t('emptyTitle')) + '</p>') +
    '<button class="btn secondary small-btn" data-action="add-asset">' + esc(t('addAsset')) + '</button>' +
    '<h3>' + esc(t('liabilities')) + '</h3>' +
    (state.liabilities.length ? state.liabilities.map((l) =>
      '<div class="list-row"><div class="main"><strong>' + esc(l.name) + '</strong><div class="muted small">' +
      esc(t('monthlyPay')) + ': ' + esc(F(l.monthly, l.currency)) + '</div></div>' +
      '<strong>' + esc(F(l.remaining, l.currency)) + '</strong>' +
      '<button class="icon-btn" data-action="del-liability" data-id="' + esc(l.id) + '" aria-label="' + esc(t('del')) + '">🗑️</button></div>').join('')
      : '<p class="muted">' + esc(t('emptyTitle')) + '</p>') +
    '<button class="btn secondary small-btn" data-action="add-liability">' + esc(t('add')) + ' · ' + esc(t('liabilities')) + '</button></section>';
  h += settingsHtml();
  return h;
}
function settingsHtml() {
  const s = state.settings;
  const configured = firebaseConfigured();
  let h = '<section class="card"><h2>⚙️ ' + esc(t('settings')) + '</h2>';
  h += '<div class="notice">' + (authUser
    ? '☁️ ' + esc(t('signedInAs')) + ' <strong>' + esc(authUser.email || '') + '</strong>'
    : '👤 ' + esc(t('guestMode'))) + '</div>';
  h += installCardHtml('settings');
  h += '<div class="row" style="margin-top:12px">' +
    (authUser
      ? '<button class="btn secondary" data-action="sign-out">' + esc(t('signOut')) + '</button>' +
        '<button class="btn ghost" data-action="delete-cloud">' + esc(t('deleteCloud')) + '</button>' +
        '<button class="btn danger" data-action="delete-account">' + esc(t('deleteAccount')) + '</button>'
      : '<button class="btn" data-action="show-login">' + esc(t('login')) + '</button>') + '</div>';
  if (!configured && !authUser) h += '<p class="muted small">' + esc(t('syncSoon')) + '</p>';
  h += '<label for="set-lang">' + esc(t('language')) + '</label><select id="set-lang">' +
    '<option value="ar"' + (s.lang === 'ar' ? ' selected' : '') + '>العربية</option>' +
    '<option value="en"' + (s.lang === 'en' ? ' selected' : '') + '>English</option></select>';
  h += '<label for="set-theme">' + esc(t('theme')) + '</label><select id="set-theme">' +
    '<option value="dark"' + (s.theme === 'dark' ? ' selected' : '') + '>' + esc(t('dark')) + '</option>' +
    '<option value="light"' + (s.theme === 'light' ? ' selected' : '') + '>' + esc(t('light')) + '</option></select>';
  h += '<p class="notice">🇪🇬 ' + esc(t('totalsInEgp')) + '</p>';
  h += '<label for="set-monthstart">' + esc(t('monthStart')) + '</label>' +
    '<input type="number" id="set-monthstart" min="1" max="28" value="' + s.monthStartDay + '">';
  h += '<h3>' + esc(t('ratesEgp')) + '</h3>' + CURRENCIES.filter((c) => c !== 'EGP').map((c) =>
    '<label for="rate-' + c + '">1 ' + c + ' = ? EGP</label>' +
    '<input type="number" step="any" min="0" id="rate-' + c + '" data-rate="' + c + '" value="' + esc(s.rates[c]) + '">').join('');
  h += '<h3>🔒 ' + esc(t('pinLock')) + '</h3><p class="muted small">' + esc(t('pinHint')) + '</p>' +
    '<div class="row">' + (s.lockEnabled
      ? '<button class="btn secondary" data-action="lock-now">' + esc(t('lockNow')) + '</button>' +
        '<button class="btn ghost" data-action="pin-off">' + esc(t('pinOff')) + '</button>'
      : '<button class="btn secondary" data-action="pin-set">' + esc(t('pinSet')) + '</button>') + '</div>' +
    '<label for="set-autolock">' + esc(t('autoLock')) + '</label>' +
    '<input type="number" id="set-autolock" min="0" max="120" value="' + s.autoLockMin + '">';
  h += '<h3>💾 ' + esc(t('privacy')) + '</h3><p class="muted">' + esc(t('privacyText')) + '</p>' +
    '<div class="row"><button class="btn secondary" data-action="export-json">' + esc(t('exportJson')) + '</button>' +
    '<button class="btn secondary" data-action="export-csv">' + esc(t('exportCsv')) + '</button>' +
    '<label class="btn secondary" style="display:inline-flex;align-items:center;margin:0" for="import-file">' + esc(t('importJson')) + '</label>' +
    '<input type="file" id="import-file" accept="application/json" hidden></div>' +
    (state.transactions.some((x) => x.source === 'demo') ? '<div class="row" style="margin-top:14px"><button class="btn secondary" data-action="remove-demo">' + esc(t('removeDemo')) + '</button></div>' : '') +
    '<div class="row" style="margin-top:14px"><button class="btn danger" data-action="reset-all">' + esc(t('resetAll')) + '</button></div>';
  return h + '</section>';
}
function render() {
  if (locked) return renderLock();
  applyThemeLang();
  const views = { home: viewHome, transactions: viewTransactions, ask: viewAsk, plan: viewPlan, more: viewMore };
  const nav = [['home', '🏠', t('home')], ['transactions', '🧾', t('transactions')], ['ask', '🤖', t('ask')], ['plan', '🎯', t('plan')], ['more', '⚙️', t('more')]];
  $('#app').innerHTML = '<div class="wrap"><header class="top"><img class="logo" src="icon.svg" alt="">' +
    '<div><h1>' + esc(t('appName')) + '</h1><p class="sub">' + esc(t('tagline')) + '</p></div><div class="spacer"></div>' +
    '<button class="icon-btn" data-action="toggle-lang" aria-label="' + esc(t('language')) + '">' + (lang() === 'ar' ? 'EN' : 'عربي') + '</button>' +
    '<button class="icon-btn" data-action="toggle-theme" aria-label="' + esc(t('theme')) + '">' + (state.settings.theme === 'dark' ? '☀️' : '🌙') + '</button></header>' +
    (views[view] || viewHome)() + '</div>' +
    '<button class="fab" data-action="quick-add" aria-label="' + esc(t('quickAdd')) + '">＋</button>' +
    '<nav class="bottom"><div class="inner">' + nav.map(([v, ic, label]) =>
      '<button data-action="nav" data-view="' + v + '" class="' + (view === v ? 'active' : '') + '"><span class="ic">' + ic + '</span>' + esc(label) + '</button>').join('') +
    '</div></nav>';
  bindViewEvents();
}

function openModal(html) {
  $('#modal-root').innerHTML = '<div class="modal-back" data-action="modal-back"><div class="modal" role="dialog" aria-modal="true">' + html + '</div></div>';
  const first = $('#modal-root input, #modal-root select, #modal-root button');
  if (first) first.focus();
}
function closeModal() { $('#modal-root').innerHTML = ''; }
function optionsHtml(list, selected, labelFn) {
  return list.map((x) => '<option value="' + esc(x.id || x) + '"' + ((x.id || x) === selected ? ' selected' : '') + '>' + esc(labelFn(x)) + '</option>').join('');
}
function txForm(tx, isConfirm) {
  tx = tx || { type: 'expense', amount: '', currency: state.settings.currency, category: 'food', merchant: '', note: '', date: todayISO(), accountId: state.accounts[0].id, source: 'manual' };
  const catsFor = (type) => allCats(type);
  const catList = tx.type === 'transfer' ? [] : catsFor(tx.type);
  openModal('<h2>' + esc(isConfirm ? t('confirmTx') : t('addTx')) + '</h2>' +
    '<form id="tx-form"><input type="hidden" id="tx-id" value="' + esc(tx.id || '') + '">' +
    '<input type="hidden" id="tx-source" value="' + esc(tx.source || 'manual') + '">' +
    '<div class="seg" role="group">' + ['expense', 'income', 'transfer'].map((v) =>
      '<button type="button" data-action="tx-type" data-type="' + v + '" class="' + v + (tx.type === v ? ' active' : '') + '">' + esc(t(v)) + '</button>').join('') + '</div>' +
    '<input type="hidden" id="tx-type" value="' + esc(tx.type) + '">' +
    '<div class="form-grid">' +
    '<div><label for="tx-amount">' + esc(t('amount')) + '</label><input type="number" id="tx-amount" step="any" min="0" required value="' + esc(tx.amount) + '"></div>' +
    '<div><label for="tx-currency">' + esc(t('currency')) + '</label><select id="tx-currency">' +
      optionsHtml(CURRENCIES, tx.currency, (c) => c) + '</select></div>' +
    (tx.type !== 'transfer'
      ? '<div><label for="tx-category">' + esc(t('category')) + '</label><select id="tx-category">' +
        optionsHtml(catList, tx.category, (c) => c[lang()] || c.ar) + '</select></div>' +
        '<div><label for="tx-merchant">' + esc(t('merchant')) + '</label><input type="text" id="tx-merchant" maxlength="80" value="' + esc(tx.merchant) + '"></div>'
      : '<div><label for="tx-toaccount">' + esc(t('toAccount')) + '</label><select id="tx-toaccount">' +
        optionsHtml(state.accounts, tx.toAccountId, (a) => a.name) + '</select></div>' +
        '<div><label for="tx-toamount">' + esc(t('amount')) + ' (' + esc(t('toAccount')) + ')</label><input type="number" id="tx-toamount" step="any" min="0" value="' + esc(tx.toAmount == null ? '' : tx.toAmount) + '"></div>') +
    (tx.type !== 'transfer' ? '<div><label for="tx-method">' + esc(t('paymentMethod')) + '</label><select id="tx-method">' +
      optionsHtml(Object.keys(PAYMENT_METHODS), tx.paymentMethod || 'cash', (m) => PAYMENT_METHODS[m].icon + ' ' + methodLabel(m, lang())) + '</select></div>' : '') +
    '<div><label for="tx-account">' + esc(tx.type === 'transfer' ? t('fromAccount') : t('account')) + '</label><select id="tx-account">' +
      optionsHtml(state.accounts, tx.accountId, (a) => a.name) + '</select></div>' +
    '<div><label for="tx-date">' + esc(t('date')) + '</label><input type="date" id="tx-date" required value="' + esc(tx.date) + '"></div>' +
    '<div class="full"><label for="tx-note">' + esc(t('note')) + '</label><input type="text" id="tx-note" maxlength="200" value="' + esc(tx.note) + '"></div>' +
    '</div>' +
    (tx.type !== 'transfer' ? '<div class="row" style="margin-top:10px"><input type="text" id="new-cat" style="flex:1" maxlength="60" placeholder="' + esc(t('customCategory')) + '" aria-label="' + esc(t('customCategory')) + '">' +
      '<button type="button" class="btn ghost small-btn" data-action="add-category">' + esc(t('addCategory')) + '</button></div>' : '') +
    '<div class="row" style="margin-top:18px"><button class="btn" type="submit" style="flex:1">' + esc(t('save')) + '</button>' +
    '<button class="btn secondary" type="button" data-action="close-modal">' + esc(t('cancel')) + '</button>' +
    (tx.id ? '<button class="btn danger" type="button" data-action="del-tx" data-id="' + esc(tx.id) + '">' + esc(t('del')) + '</button>' : '') +
    '</div></form>');
  $('#tx-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = Number($('#tx-amount').value);
    if (!isFinite(amount) || amount <= 0 || amount > 1e9) return;
    const type = $('#tx-type').value;
    const rec = {
      id: $('#tx-id').value || uid(), type, amount,
      currency: $('#tx-currency').value,
      category: type === 'transfer' ? 'transfer' : $('#tx-category').value,
      merchant: type === 'transfer' ? '' : $('#tx-merchant').value.trim().slice(0, 80),
      note: $('#tx-note').value.trim().slice(0, 200),
      date: $('#tx-date').value || todayISO(),
      paymentMethod: type === 'transfer' ? 'cash' : ($('#tx-method') ? $('#tx-method').value : 'cash'),
      accountId: $('#tx-account').value,
      toAccountId: type === 'transfer' ? $('#tx-toaccount').value : '',
      toAmount: type === 'transfer' && $('#tx-toamount').value ? Number($('#tx-toamount').value) : null,
      source: $('#tx-source').value || 'manual'
    };
    const i = state.transactions.findIndex((x) => x.id === rec.id);
    if (i >= 0) state.transactions[i] = rec; else state.transactions.push(rec);
    save(); closeModal(); toast(t('saved')); render();
  });
}
function quickForm(type) {
  type = type === 'income' ? 'income' : 'expense';
  const cats = allCats(type);
  let selCat = cats[0] ? cats[0].id : 'other';
  let selMethod = 'cash';
  let selCur = 'EGP';
  const chipRow = (items, attr, selected) => '<div class="chips scroll-chips">' + items.map((x) =>
    '<button type="button" class="chip' + (x.id === selected ? ' active' : '') + '" data-quick-' + attr + '="' + esc(x.id) + '">' + esc(x.label) + '</button>').join('') + '</div>';
  openModal('<h2>⚡ ' + esc(t('quickAdd')) + '</h2>' +
    '<div class="seg seg2" role="group">' +
    '<button type="button" data-quick-type="expense" class="expense' + (type === 'expense' ? ' active' : '') + '">− ' + esc(t('expense')) + '</button>' +
    '<button type="button" data-quick-type="income" class="income' + (type === 'income' ? ' active' : '') + '">＋ ' + esc(t('income')) + '</button></div>' +
    '<form id="quick-form"><label for="q-amount">' + esc(t('amount')) + '</label>' +
    '<input type="number" id="q-amount" class="big-amount" step="any" min="0" inputmode="decimal" required placeholder="0" aria-label="' + esc(t('amount')) + '">' +
    '<div id="q-cats">' + chipRow(cats.map((c) => ({ id: c.id, label: (c.icon || '🏷️') + ' ' + catLabel(state, c.id, lang()) })), 'cat', selCat) + '</div>' +
    '<label>' + esc(t('paymentMethod')) + '</label><div id="q-methods">' +
    chipRow(Object.keys(PAYMENT_METHODS).map((m) => ({ id: m, label: PAYMENT_METHODS[m].icon + ' ' + methodLabel(m, lang()) })), 'method', selMethod) + '</div>' +
    '<label>' + esc(t('currency')) + '</label><div id="q-curs">' +
    chipRow(['EGP', 'SAR', 'USD'].concat(CURRENCIES.filter((c) => !['EGP', 'SAR', 'USD'].includes(c))).map((c) => ({ id: c, label: c })), 'cur', selCur) + '</div>' +
    '<div class="form-grid"><div><label for="q-date">' + esc(t('date')) + '</label><input type="date" id="q-date" value="' + todayISO() + '" required></div>' +
    '<div><label for="q-account">' + esc(t('account')) + '</label><select id="q-account">' +
    optionsHtml(state.accounts, state.accounts[0].id, (a) => a.name) + '</select></div>' +
    '<div class="full"><label for="q-note">' + esc(t('note')) + ' / ' + esc(t('merchant')) + '</label>' +
    '<input type="text" id="q-note" maxlength="120" placeholder="' + esc(t('note')) + '"></div></div>' +
    '<div class="row" style="margin-top:16px"><button class="btn" type="submit" style="flex:1">' + esc(t('save')) + '</button>' +
    '<button class="btn secondary" type="button" data-action="close-modal">' + esc(t('cancel')) + '</button></div></form>');
  const modal = $('#modal-root');
  const markActive = (container, attr, val) => container.querySelectorAll('[data-quick-' + attr + ']')
    .forEach((b) => b.classList.toggle('active', b.dataset['quick' + attr[0].toUpperCase() + attr.slice(1)] === val));
  modal.querySelectorAll('[data-quick-type]').forEach((b) => b.addEventListener('click', () => quickForm(b.dataset.quickType)));
  modal.querySelectorAll('[data-quick-cat]').forEach((b) => b.addEventListener('click', () => { selCat = b.dataset.quickCat; markActive(modal, 'cat', selCat); }));
  modal.querySelectorAll('[data-quick-method]').forEach((b) => b.addEventListener('click', () => {
    selMethod = b.dataset.quickMethod; markActive(modal, 'method', selMethod);
    const match = state.accounts.find((a) => a.type === selMethod || (selMethod === 'instapay' && a.type === 'bank'));
    if (match) $('#q-account').value = match.id;
  }));
  modal.querySelectorAll('[data-quick-cur]').forEach((b) => b.addEventListener('click', () => { selCur = b.dataset.quickCur; markActive(modal, 'cur', selCur); }));
  $('#q-amount').focus();
  $('#quick-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = Number($('#q-amount').value);
    if (!isFinite(amount) || amount <= 0 || amount > 1e9) return;
    state.transactions.push({
      id: uid(), type, amount, currency: selCur, category: selCat,
      merchant: $('#q-note').value.trim().slice(0, 80), note: '',
      date: $('#q-date').value || todayISO(), paymentMethod: selMethod,
      accountId: $('#q-account').value, toAccountId: '', toAmount: null, source: 'quick'
    });
    save(); closeModal(); toast(t('saved')); render();
  });
}
function simpleForm(title, fields, onSubmit) {
  openModal('<h2>' + esc(title) + '</h2><form id="simple-form"><div class="form-grid">' +
    fields.map((f) => '<div id="sf-wrap-' + esc(f.id) + '" class="' + (f.full ? 'full' : '') + '"><label for="sf-' + esc(f.id) + '">' + esc(f.label) + '</label>' +
      (f.checkbox
        ? '<label class="check-row"><input type="checkbox" id="sf-' + esc(f.id) + '"' + (f.value ? ' checked' : '') + '> ' + esc(f.label) + '</label>'
        : f.options
        ? '<select id="sf-' + esc(f.id) + '">' + optionsHtml(f.options, f.value, f.labelFn || ((x) => x.name || x)) + '</select>'
        : '<input type="' + esc(f.type || 'text') + '" id="sf-' + esc(f.id) + '" value="' + esc(f.value == null ? '' : f.value) + '"' +
          (f.min != null ? ' min="' + f.min + '"' : '') + (f.max != null ? ' max="' + f.max + '"' : '') +
          (f.step ? ' step="' + f.step + '"' : '') + (f.required ? ' required' : '') + ' maxlength="120">') + '</div>').join('') +
    '</div><div class="row" style="margin-top:18px"><button class="btn" type="submit" style="flex:1">' + esc(t('save')) + '</button>' +
    '<button class="btn secondary" type="button" data-action="close-modal">' + esc(t('cancel')) + '</button></div></form>');
  // Conditional fields: showWhen {field, equals} or {field, notEquals} — toggled live.
  const applyVisibility = () => fields.forEach((f) => {
    if (!f.showWhen) return;
    const src = $('#sf-' + f.showWhen.field);
    const wrap = $('#sf-wrap-' + f.id);
    if (!src || !wrap) return;
    const show = f.showWhen.equals != null ? src.value === f.showWhen.equals : src.value !== f.showWhen.notEquals;
    wrap.style.display = show ? '' : 'none';
  });
  fields.forEach((f) => {
    if (!f.showWhen) return;
    const src = $('#sf-' + f.showWhen.field);
    if (src) src.addEventListener('change', applyVisibility);
  });
  applyVisibility();
  $('#simple-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const vals = {};
    fields.forEach((f) => { const el = $('#sf-' + f.id); vals[f.id] = f.checkbox ? el.checked : el.value; });
    onSubmit(vals);
  });
}
function confirmDialog(message, actionLabel, onYes) {
  openModal('<h2>' + esc(message) + '</h2><div class="row" style="margin-top:16px">' +
    '<button class="btn danger" id="confirm-yes" style="flex:1">' + esc(actionLabel) + '</button>' +
    '<button class="btn secondary" data-action="close-modal">' + esc(t('cancel')) + '</button></div>');
  $('#confirm-yes').addEventListener('click', () => { closeModal(); onYes(); });
}
function loadDemo() {
  const now = new Date();
  const d = (offset) => todayISO(new Date(now.getFullYear(), now.getMonth(), Math.max(1, now.getDate() - offset)));
  const demo = [
    { type: 'income', amount: 15000, category: 'salary', merchant: lang() === 'ar' ? 'المرتب' : 'Salary', date: d(20) },
    { type: 'expense', amount: 180, category: 'food', merchant: 'Starbucks', date: d(1) },
    { type: 'expense', amount: 250, category: 'transport', merchant: 'Uber', date: d(2) },
    { type: 'expense', amount: 1200, category: 'shopping', merchant: 'Carrefour', date: d(4) },
    { type: 'expense', amount: 199, category: 'subscriptions', merchant: 'Netflix', date: d(6) },
    { type: 'expense', amount: 600, category: 'housing', merchant: lang() === 'ar' ? 'فاتورة كهرباء' : 'Electricity', date: d(8) },
    { type: 'expense', amount: 450, category: 'food', merchant: lang() === 'ar' ? 'مطعم' : 'Restaurant', date: d(3) }
  ].map((x) => Object.assign({ id: uid(), currency: 'EGP', note: 'demo', paymentMethod: 'cash', accountId: state.accounts[0].id, toAccountId: '', toAmount: null, source: 'demo' }, x));
  state.transactions.push(...demo);
  if (!state.budgets.food) state.budgets.food = 3000;
  if (!state.goals.length) state.goals.push({ id: uid(), source: 'demo', name: lang() === 'ar' ? 'صندوق طوارئ' : 'Emergency fund', target: 20000, saved: 5000, currency: state.settings.currency });
  save(); render();
}
function removeDemo() {
  state.transactions = state.transactions.filter((x) => x.source !== 'demo');
  state.goals = state.goals.filter((x) => x.source !== 'demo');
  save(); render(); toast(t('demoRemoved'));
}
function download(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement('a'); a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function bindViewEvents() {
  const smart = $('#smart-form');
  if (smart) smart.addEventListener('submit', (e) => {
    e.preventDefault();
    const parsed = parseVoiceText($('#smart-input').value, state.settings.currency);
    if (!parsed) { toast(t('noAmount')); return; }
    parsed.accountId = state.accounts[0].id;
    txForm(parsed, true);
  });
  const ask = $('#ask-form');
  if (ask) ask.addEventListener('submit', (e) => {
    e.preventDefault();
    askAnswer = answerQuestion($('#ask-input').value, state, todayISO());
    render();
  });
  const filters = { 'f-q': 'q', 'f-type': 'type', 'f-cat': 'category', 'f-acc': 'account', 'f-month': 'month', 'f-method': 'method', 'f-from': 'from', 'f-to': 'to' };
  Object.entries(filters).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', () => { txFilter[key] = el.value; render(); });
  });
  const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('change', () => fn(el)); };
  bind('set-lang', (el) => { state.settings.lang = el.value; save(); render(); });
  bind('set-theme', (el) => { state.settings.theme = el.value; save(); render(); });
  bind('set-cur', (el) => { state.settings.currency = el.value; save(); render(); });
  bind('set-monthstart', (el) => { state.settings.monthStartDay = Math.min(28, Math.max(1, parseInt(el.value, 10) || 1)); save(); render(); });
  bind('set-autolock', (el) => { state.settings.autoLockMin = Math.min(120, Math.max(0, parseInt(el.value, 10) || 0)); save(); resetLockTimer(); });
  document.querySelectorAll('[data-rate]').forEach((el) => el.addEventListener('change', () => {
    const v = Number(el.value); if (isFinite(v) && v > 0) { state.settings.rates[el.dataset.rate] = v; save(); render(); }
  }));
  const imp = document.getElementById('import-file');
  if (imp) imp.addEventListener('change', async () => {
    const file = imp.files[0]; if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast(t('importBad')); return; }
    try {
      const parsed = sanitizeState(JSON.parse(await file.text()));
      if (!parsed) { toast(t('importBad')); return; }
      state = parsed; save(); toast(t('importOk')); render();
    } catch (e) { toast(t('importBad')); }
  });
}
function startVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { toast(t('voiceUnsupported')); return; }
  const rec = new SR();
  rec.lang = lang() === 'ar' ? 'ar-EG' : 'en-US';
  rec.interimResults = true;
  const btn = $('#mic-btn'), tr = $('#transcript');
  if (btn) btn.classList.add('listening');
  if (tr) tr.textContent = t('listening');
  let finalText = '';
  rec.onresult = (e) => {
    let interim = '';
    for (const r of e.results) { if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript; }
    if (tr) tr.textContent = finalText + interim;
  };
  rec.onerror = (e) => {
    if (btn) btn.classList.remove('listening');
    toast(e.error === 'not-allowed' ? t('micDenied') : t('noAmount'));
  };
  rec.onend = () => {
    if (btn) btn.classList.remove('listening');
    if (!finalText.trim()) return;
    const parsed = parseVoiceText(finalText, state.settings.currency);
    if (!parsed) { toast(t('noAmount')); return; }
    parsed.accountId = state.accounts[0].id;
    txForm(parsed, true);
  };
  try { rec.start(); } catch (e) { toast(t('micDenied')); }
}

/* ---------- optional local PIN lock (PBKDF2, never plaintext) ---------- */
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function hashPin(pin, saltB64, iterations) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: unb64(saltB64), iterations, hash: 'SHA-256' }, key, 256);
  return b64(bits);
}
async function setPin(pin) {
  const salt = b64(crypto.getRandomValues(new Uint8Array(16)));
  const iterations = 210000;
  const hash = await hashPin(pin, salt, iterations);
  localStorage.setItem(LOCK_KEY, JSON.stringify({ salt, hash, iterations, fails: 0 }));
  state.settings.lockEnabled = true; save();
}
async function verifyPin(pin) {
  try {
    const rec = JSON.parse(localStorage.getItem(LOCK_KEY) || 'null');
    if (!rec) return false;
    const hash = await hashPin(pin, rec.salt, rec.iterations);
    const ok = hash === rec.hash;
    rec.fails = ok ? 0 : (rec.fails || 0) + 1;
    localStorage.setItem(LOCK_KEY, JSON.stringify(rec));
    return ok;
  } catch (e) { return false; }
}
function lockApp() {
  if (!state.settings.lockEnabled || !localStorage.getItem(LOCK_KEY)) return;
  locked = true; sessionStorage.removeItem('ft.unlocked'); renderLock();
}
function resetLockTimer() {
  clearTimeout(lockTimer);
  if (state && state.settings.lockEnabled && state.settings.autoLockMin > 0 && !locked) {
    lockTimer = setTimeout(lockApp, state.settings.autoLockMin * 60000);
  }
}
function renderLock() {
  applyThemeLang();
  $('#app').innerHTML = '<div class="lock-wrap"><div class="lock-card">' +
    '<img class="logo" src="icon.svg" alt=""><h1>🔒 ' + esc(t('appName')) + '</h1>' +
    '<p class="muted">' + esc(t('pinEnter')) + '</p>' +
    '<form id="lock-form"><label for="pin-input">' + esc(t('pinEnter')) + '</label>' +
    '<input type="password" id="pin-input" inputmode="numeric" autocomplete="current-password" required>' +
    '<p class="err" id="lock-err"></p><button class="btn" type="submit" id="unlock-btn">' + esc(t('unlock')) + '</button></form>' +
    '<button class="link-btn" data-action="pin-forgot">' + esc(t('forgot')) + '</button></div></div>';
  $('#lock-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#unlock-btn'); btn.disabled = true;
    const ok = await verifyPin($('#pin-input').value);
    if (ok) {
      locked = false; sessionStorage.setItem('ft.unlocked', '1'); render(); resetLockTimer();
    } else {
      const rec = JSON.parse(localStorage.getItem(LOCK_KEY) || '{}');
      const delay = Math.min(30, Math.pow(2, Math.min(5, rec.fails || 1)));
      $('#lock-err').textContent = t('pinWrong') + ' (' + delay + 's)';
      setTimeout(() => { btn.disabled = false; }, delay * 1000);
    }
  });
}

/* ---------- Firebase auth + Firestore sync (optional, guest works without) ---------- */
function firebaseConfigured() {
  const c = window.FIREBASE_CONFIG;
  return !!(c && c.apiKey && !String(c.apiKey).startsWith('YOUR_') && c.projectId && !String(c.projectId).startsWith('YOUR_'));
}
function inAppBrowser() { return /FBAN|FBAV|Instagram|Line\//i.test(navigator.userAgent); }
async function loadFirebase() {
  if (firebaseCtx || !firebaseConfigured()) return firebaseCtx;
  const V = '10.13.2';
  const base = 'https://www.gstatic.com/firebasejs/' + V + '/';
  const [appMod, authMod, fsMod] = await Promise.all([
    import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')
  ]);
  const app = appMod.initializeApp(window.FIREBASE_CONFIG);
  firebaseCtx = {
    auth: authMod.getAuth(app), db: fsMod.getFirestore(app),
    doc: fsMod.doc, getDoc: fsMod.getDoc, setDoc: fsMod.setDoc, deleteDoc: fsMod.deleteDoc,
    GoogleAuthProvider: authMod.GoogleAuthProvider, signInWithPopup: authMod.signInWithPopup,
    signInWithRedirect: authMod.signInWithRedirect, getRedirectResult: authMod.getRedirectResult,
    signInWithEmailAndPassword: authMod.signInWithEmailAndPassword,
    createUserWithEmailAndPassword: authMod.createUserWithEmailAndPassword,
    sendPasswordResetEmail: authMod.sendPasswordResetEmail,
    signOut: authMod.signOut, onAuthStateChanged: authMod.onAuthStateChanged
  };
  if (firebaseCtx.getRedirectResult) firebaseCtx.getRedirectResult(firebaseCtx.auth).catch(() => {});
  firebaseCtx.onAuthStateChanged(firebaseCtx.auth, async (user) => {
    if (user) {
      const guest = loadLocal(GUEST_KEY);
      authUser = { uid: user.uid, email: user.email || '' };
      let cloud = null;
      try {
        const snap = await firebaseCtx.getDoc(firebaseCtx.doc(firebaseCtx.db, 'users', user.uid, 'data', 'state'));
        if (snap.exists()) cloud = sanitizeState(snap.data().state);
      } catch (e) { /* offline: use local synced copy */ }
      const localSynced = loadLocal(currentKey());
      state = mergeStates(guest && guest.transactions.length ? guest : localSynced, cloud) || state;
      localStorage.setItem('ft.seen', '1');
      save(); if (!locked) render();
    } else if (authUser) {
      localStorage.removeItem('ft.synced.' + authUser.uid);
      authUser = null;
      state = loadLocal(GUEST_KEY) || defaultState();
      if (!locked) render();
    }
  });
  return firebaseCtx;
}
function renderLogin() {
  applyThemeLang();
  const configured = firebaseConfigured();
  const inApp = inAppBrowser();
  $('#app').innerHTML = '<div class="lock-wrap"><div class="lock-card">' +
    '<img class="logo" src="icon.svg" alt=""><h1>' + esc(t('loginTitle')) + '</h1>' +
    '<p class="muted">' + esc(t('loginSub')) + '</p>' +
    (configured
      ? (inApp ? '<p class="notice">' + esc(t('inAppBrowser')) + '</p>' : '') +
        '<button class="btn secondary" data-action="google-login" ' + (inApp ? 'disabled' : '') + '>🔐 ' + esc(t('google')) + '</button>' +
        '<p class="muted">— ' + esc(t('or')) + ' —</p>' +
        '<form id="login-form"><label for="login-email">' + esc(t('email')) + '</label>' +
        '<input type="email" id="login-email" autocomplete="email" required>' +
        '<label for="login-password">' + esc(t('password')) + '</label>' +
        '<input type="password" id="login-password" autocomplete="current-password" minlength="8" required>' +
        '<p class="err" id="login-err"></p>' +
        '<button class="btn" type="submit">' + esc(t('signIn')) + '</button>' +
        '<button class="btn secondary" type="button" data-action="create-account" style="margin-top:10px">' + esc(t('createAccount')) + '</button></form>' +
        '<button class="link-btn" data-action="forgot-password">' + esc(t('forgot')) + '</button>'
      : '<p class="notice">' + esc(t('syncSoon')) + '</p>') +
    '<button class="btn ' + (configured ? 'ghost' : '') + '" data-action="guest" style="margin-top:12px">' + esc(t('guest')) + '</button>' +
    '<p class="muted small" style="margin-top:14px">' + esc(t('privacyText')) + '</p></div></div>';
  const form = $('#login-form');
  if (form) form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const ctx = await loadFirebase();
      await ctx.signInWithEmailAndPassword(ctx.auth, $('#login-email').value.trim(), $('#login-password').value);
    } catch (err) { $('#login-err').textContent = t('authError') + (err && err.code ? ' (' + err.code + ')' : ''); }
  });
}

/* ---------- global actions ---------- */
document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action, id = el.dataset.id;
  resetLockTimer();
  if (action === 'modal-back' && e.target === el) closeModal();
  else if (action === 'close-modal') closeModal();
  else if (action === 'nav') { view = el.dataset.view; render(); window.scrollTo(0, 0); }
  else if (action === 'toggle-lang') { state.settings.lang = lang() === 'ar' ? 'en' : 'ar'; save(); render(); }
  else if (action === 'toggle-theme') { state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark'; save(); render(); }
  else if (action === 'voice') startVoice();
  else if (action === 'install-app') installApp();
  else if (action === 'install-copy') copyInstallLink();
  else if (action === 'install-dismiss') {
    try { localStorage.setItem('ft.installSnoozeUntil', String(Date.now() + 14 * 24 * 60 * 60 * 1000)); } catch (e) { /* storage unavailable */ }
    render();
  }
  else if (action === 'demo') loadDemo();
  else if (action === 'remove-demo') removeDemo();
  else if (action === 'add-tx') txForm(null, false);
  else if (action === 'quick-add') quickForm(el.dataset.type);
  else if (action === 'edit-tx') { const tx = state.transactions.find((x) => x.id === id); if (tx) txForm(tx, false); }
  else if (action === 'del-tx') confirmDialog(t('confirmDelete'), t('yesDelete'), () => {
    state.transactions = state.transactions.filter((x) => x.id !== id); save(); render();
  });
  else if (action === 'tx-type') {
    const cur = {
      id: $('#tx-id').value, type: el.dataset.type,
      amount: $('#tx-amount').value, currency: $('#tx-currency').value,
      category: el.dataset.type === 'income' ? 'salary' : 'food',
      merchant: $('#tx-merchant') ? $('#tx-merchant').value : '',
      note: $('#tx-note').value, date: $('#tx-date').value,
      paymentMethod: $('#tx-method') ? $('#tx-method').value : 'cash', accountId: $('#tx-account').value, source: $('#tx-source').value
    };
    txForm(cur, false);
  }
  else if (action === 'add-category') {
    const name = $('#new-cat').value.trim().slice(0, 60);
    if (!name) return;
    const type = $('#tx-type').value;
    const cat = { id: 'custom_' + uid(), name };
    state.customCategories[type].push(cat); save();
    const sel = $('#tx-category');
    const opt = document.createElement('option'); opt.value = cat.id; opt.textContent = name;
    sel.appendChild(opt); sel.value = cat.id;
    $('#new-cat').value = '';
  }
  else if (action === 'parse-sms') {
    const input = $('#sms-input');
    const parsed = parseSms(input.value, state.settings.currency);
    input.value = ''; // raw SMS never persisted
    if (!parsed) { toast(t('noAmount')); return; }
    parsed.accountId = state.accounts[0].id;
    txForm(parsed, true);
  }
  else if (action === 'ask-preset') { askAnswer = answerQuestion(el.dataset.q, state, todayISO()); render(); }
  else if (action === 'edit-budget') {
    simpleForm(t('budgets') + ' · ' + catLabel(state, id, lang()),
      [{ id: 'amount', label: t('amount') + ' (' + state.settings.currency + ')', type: 'number', min: 0, step: 'any', value: state.budgets[id] || '' }],
      (v) => { const n = Number(v.amount); if (n > 0) state.budgets[id] = n; else delete state.budgets[id]; save(); closeModal(); render(); });
  }
  else if (action === 'add-goal' || action === 'edit-goal') {
    const g = state.goals.find((x) => x.id === id) || { name: '', target: '', saved: 0, currency: 'EGP', deadline: '' };
    simpleForm(t('goals'), [
      { id: 'name', label: t('name'), required: true, full: true, value: g.name },
      { id: 'target', label: t('target'), type: 'number', min: 0, step: 'any', required: true, value: g.target },
      { id: 'saved', label: t('savedAmt'), type: 'number', min: 0, step: 'any', value: g.saved },
      { id: 'deadline', label: t('deadline'), type: 'date', value: g.deadline || '' },
      { id: 'currency', label: t('currency'), options: CURRENCIES, value: g.currency, labelFn: (c) => c }
    ], (v) => {
      const rec = { id: g.id || uid(), name: v.name.slice(0, 80), target: Math.abs(Number(v.target) || 0),
        saved: Math.abs(Number(v.saved) || 0), currency: v.currency,
        deadline: /^\d{4}-\d{2}-\d{2}$/.test(v.deadline) ? v.deadline : '' };
      const i = state.goals.findIndex((x) => x.id === rec.id);
      if (i >= 0) state.goals[i] = rec; else state.goals.push(rec);
      save(); closeModal(); render();
    });
  }
  else if (action === 'contribute') simpleForm(t('contribute'),
    [{ id: 'amount', label: t('amount'), type: 'number', min: 0, step: 'any', required: true }],
    (v) => { const g = state.goals.find((x) => x.id === id); if (g) g.saved += Math.abs(Number(v.amount) || 0); save(); closeModal(); render(); });
  else if (action === 'del-goal') confirmDialog(t('confirmDelete'), t('yesDelete'), () => { state.goals = state.goals.filter((x) => x.id !== id); save(); render(); });
  else if (action === 'add-debt' || action === 'edit-debt') {
    const d = state.debts.find((x) => x.id === id) || { direction: 'owe', person: '', amount: '', paidAmount: 0, currency: 'EGP', dueDate: '', note: '' };
    simpleForm(t('debts'), [
      { id: 'direction', label: t('type'), options: [{ id: 'owe', name: t('iOwe') }, { id: 'owed', name: t('owedToMe') }], value: d.direction },
      { id: 'person', label: t('person'), required: true, value: d.person },
      { id: 'amount', label: t('amount'), type: 'number', min: 0, step: 'any', required: true, value: d.amount },
      { id: 'paidAmount', label: t('paidSoFar'), type: 'number', min: 0, step: 'any', value: d.paidAmount || 0 },
      { id: 'dueDate', label: t('deadline'), type: 'date', value: d.dueDate || '' },
      { id: 'currency', label: t('currency'), options: CURRENCIES, value: d.currency, labelFn: (c) => c },
      { id: 'note', label: t('note'), value: d.note || '', full: true }
    ], (v) => {
      const amount = Math.abs(Number(v.amount) || 0);
      const rec = { id: d.id || uid(), direction: v.direction === 'owed' ? 'owed' : 'owe',
        person: v.person.slice(0, 80), amount,
        paidAmount: Math.min(amount, Math.abs(Number(v.paidAmount) || 0)),
        currency: v.currency, dueDate: /^\d{4}-\d{2}-\d{2}$/.test(v.dueDate) ? v.dueDate : '',
        note: (v.note || '').slice(0, 200) };
      const i = state.debts.findIndex((x) => x.id === rec.id);
      if (i >= 0) state.debts[i] = rec; else state.debts.push(rec);
      save(); closeModal(); render();
    });
  }
  else if (action === 'debt-pay') {
    const d = state.debts.find((x) => x.id === id);
    if (d) simpleForm(t('recordPayment') + ' · ' + d.person, [
      { id: 'amount', label: t('amount') + ' (' + d.currency + ')', type: 'number', min: 0, step: 'any', required: true, value: debtRemaining(d) },
      { id: 'asTx', label: t('recordAsTx'), checkbox: true, value: false, full: true }
    ], (v) => {
      const pay = Math.min(debtRemaining(d), Math.abs(Number(v.amount) || 0));
      if (pay <= 0) { closeModal(); return; }
      d.paidAmount = (d.paidAmount || 0) + pay;
      if (v.asTx) state.transactions.push({
        id: uid(), type: d.direction === 'owe' ? 'expense' : 'income', amount: pay, currency: d.currency,
        category: d.direction === 'owe' ? 'other' : 'other_income', merchant: d.person, note: t('debts'),
        date: todayISO(), paymentMethod: 'cash', accountId: state.accounts[0].id,
        toAccountId: '', toAmount: null, source: 'debt'
      });
      save(); closeModal(); toast(t('saved')); render();
    });
  }
  else if (action === 'del-debt') confirmDialog(t('confirmDelete'), t('yesDelete'), () => { state.debts = state.debts.filter((x) => x.id !== id); save(); render(); });
  else if (action === 'add-category-manage') {
    const type = el.dataset.type === 'income' ? 'income' : 'expense';
    const input = document.getElementById('new-cat-' + type);
    const name = input ? input.value.trim().slice(0, 60) : '';
    if (!name) return;
    state.customCategories[type].push({ id: 'custom_' + uid(), name });
    save(); render();
  }
  else if (action === 'edit-category') {
    const type = el.dataset.type === 'income' ? 'income' : 'expense';
    simpleForm(t('editCategory'), [{ id: 'name', label: t('name'), required: true, full: true, value: catLabel(state, id, lang()) }],
      (v) => {
        const name = v.name.trim().slice(0, 60); if (!name) return;
        const custom = state.customCategories[type].find((c) => c.id === id);
        if (custom) custom.name = name; else state.categoryEdits[id] = name;
        save(); closeModal(); render();
      });
  }
  else if (action === 'del-category') {
    const type = el.dataset.type === 'income' ? 'income' : 'expense';
    confirmDialog(t('catDeleteNote'), t('yesDelete'), () => { deleteCategory(state, type, id); save(); render(); });
  }
  else if (action === 'add-recurring') simpleForm(t('recurring'), [
    { id: 'name', label: t('name'), required: true, full: true },
    { id: 'amount', label: t('amount'), type: 'number', min: 0, step: 'any', required: true },
    { id: 'dueDay', label: t('dueDay'), type: 'number', min: 1, max: 31, value: 1, required: true },
    { id: 'category', label: t('category'), options: CATEGORIES.expense, value: 'subscriptions', labelFn: (c) => c[lang()] || c.ar },
    { id: 'accountId', label: t('account'), options: state.accounts, value: state.accounts[0].id, labelFn: (a) => a.name },
    { id: 'currency', label: t('currency'), options: CURRENCIES, value: state.settings.currency, labelFn: (c) => c }
  ], (v) => { state.recurring.push({ id: uid(), name: v.name.slice(0, 80), amount: Math.abs(Number(v.amount) || 0), dueDay: Math.min(31, Math.max(1, parseInt(v.dueDay, 10) || 1)), category: v.category, accountId: v.accountId, currency: v.currency, kind: 'bill', lastPaidPeriod: '' }); save(); closeModal(); render(); });
  else if (action === 'pay-recurring') {
    const r = state.recurring.find((x) => x.id === id);
    if (r) {
      state.transactions.push({ id: uid(), type: 'expense', amount: r.amount, currency: r.currency, category: r.category,
        merchant: r.name, note: '', date: todayISO(), paymentMethod: 'cash', accountId: r.accountId, toAccountId: '', toAmount: null, source: 'recurring' });
      r.lastPaidPeriod = todayISO().slice(0, 7);
      save(); toast(t('saved')); render();
    }
  }
  else if (action === 'del-recurring') confirmDialog(t('confirmDelete'), t('yesDelete'), () => { state.recurring = state.recurring.filter((x) => x.id !== id); save(); render(); });
  else if (action === 'add-account' || action === 'edit-account') {
    const acc = state.accounts.find((x) => x.id === id) || { name: '', type: 'cash', currency: state.settings.currency, opening: 0 };
    simpleForm(t('accounts'), [
      { id: 'name', label: t('name'), required: true, value: acc.name, full: true },
      { id: 'type', label: t('type'), options: Object.keys(ACCOUNT_TYPES).map((k) => ({ id: k, name: ACCOUNT_TYPES[k][lang()] })), value: acc.type },
      { id: 'currency', label: t('currency'), options: CURRENCIES, value: acc.currency, labelFn: (c) => c },
      { id: 'opening', label: t('opening'), type: 'number', step: 'any', value: acc.opening }
    ], (v) => {
      const rec = { id: acc.id || uid(), name: v.name.slice(0, 60), type: v.type, currency: v.currency, opening: Number(v.opening) || 0 };
      const i = state.accounts.findIndex((x) => x.id === rec.id);
      if (i >= 0) state.accounts[i] = rec; else state.accounts.push(rec);
      save(); closeModal(); render();
    });
  }
  else if (action === 'add-asset' || action === 'edit-asset') {
    const asset = state.assets.find((x) => x.id === id) ||
      { name: '', kind: 'stocks', grams: 0, pricePerGram: 0, investedAmount: '', currentValue: 0, currency: state.settings.currency };
    simpleForm(action === 'edit-asset' ? t('editAsset') : t('addAsset'), [
      { id: 'name', label: t('name'), required: true, full: true, value: asset.name },
      { id: 'kind', label: t('type'), options: Object.keys(ASSET_KINDS).map((k) => ({ id: k, name: ASSET_KINDS[k].icon + ' ' + ASSET_KINDS[k][lang()] })), value: asset.kind },
      { id: 'investedAmount', label: t('investedAmount'), type: 'number', min: 0, step: 'any', value: asset.investedAmount == null ? '' : asset.investedAmount },
      { id: 'currentValue', label: t('currentValue'), type: 'number', min: 0, step: 'any', value: assetCurrentValue(asset), showWhen: { field: 'kind', notEquals: 'gold' } },
      { id: 'grams', label: t('grams') + ' (' + t('gold') + ')', type: 'number', min: 0, step: 'any', value: asset.grams || 0, showWhen: { field: 'kind', equals: 'gold' } },
      { id: 'pricePerGram', label: t('pricePerGram'), type: 'number', min: 0, step: 'any', value: asset.pricePerGram || 0, showWhen: { field: 'kind', equals: 'gold' } },
      { id: 'currency', label: t('currency'), options: CURRENCIES, value: asset.currency, labelFn: (c) => c }
    ], (v) => {
      const grams = Math.abs(Number(v.grams) || 0);
      const pricePerGram = Math.abs(Number(v.pricePerGram) || 0);
      // Gold's current value is grams x price per gram, never the hidden manual field.
      const currentValue = v.kind === 'gold' ? grams * pricePerGram : Math.abs(Number(v.currentValue) || 0);
      const rec = { id: asset.id || uid(), name: v.name.slice(0, 80), kind: ASSET_KINDS[v.kind] ? v.kind : 'other',
        grams: v.kind === 'gold' ? grams : 0, pricePerGram: v.kind === 'gold' ? pricePerGram : 0,
        investedAmount: v.investedAmount === '' || v.investedAmount == null ? null : Math.abs(Number(v.investedAmount) || 0),
        currentValue, value: currentValue, currency: v.currency };
      const i = state.assets.findIndex((x) => x.id === rec.id);
      if (i >= 0) state.assets[i] = rec; else state.assets.push(rec);
      save(); closeModal(); render();
    });
  }
  else if (action === 'del-asset') confirmDialog(t('confirmDelete'), t('yesDelete'), () => { state.assets = state.assets.filter((x) => x.id !== id); save(); render(); });
  else if (action === 'add-liability') simpleForm(t('liabilities'), [
    { id: 'name', label: t('name'), required: true, full: true },
    { id: 'remaining', label: t('remainingDebt'), type: 'number', min: 0, step: 'any', required: true },
    { id: 'monthly', label: t('monthlyPay'), type: 'number', min: 0, step: 'any', value: 0 },
    { id: 'currency', label: t('currency'), options: CURRENCIES, value: state.settings.currency, labelFn: (c) => c }
  ], (v) => { state.liabilities.push({ id: uid(), name: v.name.slice(0, 80), remaining: Math.abs(Number(v.remaining) || 0), monthly: Math.abs(Number(v.monthly) || 0), currency: v.currency }); save(); closeModal(); render(); });
  else if (action === 'del-liability') confirmDialog(t('confirmDelete'), t('yesDelete'), () => { state.liabilities = state.liabilities.filter((x) => x.id !== id); save(); render(); });
  else if (action === 'export-json') download('hesabak-backup.json', JSON.stringify(state, null, 2), 'application/json');
  else if (action === 'export-csv') {
    const rows = [['date', 'type', 'amount', 'currency', 'category', 'merchant', 'note', 'payment_method', 'account']];
    state.transactions.forEach((x) => rows.push([x.date, x.type, x.amount, x.currency, catLabel(state, x.category, lang()), x.merchant, x.note, methodLabel(x.paymentMethod, lang()),
      (state.accounts.find((a) => a.id === x.accountId) || {}).name || '']));
    download('hesabak.csv', rows.map((r) => r.map(csvCell).join(',')).join('\n'), 'text/csv;charset=utf-8');
  }
  else if (action === 'reset-all') confirmDialog(t('confirmWipe'), t('yesDelete'), () => {
    localStorage.removeItem(currentKey());
    state = defaultState(); save(); render();
  });
  else if (action === 'guest') { localStorage.setItem('ft.seen', '1'); render(); }
  else if (action === 'show-login') renderLogin();
  else if (action === 'google-login') {
    try {
      const ctx = await loadFirebase();
      try { await ctx.signInWithPopup(ctx.auth, new ctx.GoogleAuthProvider()); }
      catch (err) {
        if (err && (err.code === 'auth/popup-blocked' || err.code === 'auth/cancelled-popup-request' || err.code === 'auth/internal-error')) {
          await ctx.signInWithRedirect(ctx.auth, new ctx.GoogleAuthProvider());
        } else throw err;
      }
    } catch (err) { toast(t('authError') + (err && err.code ? ' (' + err.code + ')' : '')); }
  }
  else if (action === 'create-account') {
    const email = $('#login-email').value.trim(), pass = $('#login-password').value;
    if (pass.length < 8) { $('#login-err').textContent = t('weakPassword'); return; }
    try { const ctx = await loadFirebase(); await ctx.createUserWithEmailAndPassword(ctx.auth, email, pass); }
    catch (err) { $('#login-err').textContent = t('authError') + (err && err.code ? ' (' + err.code + ')' : ''); }
  }
  else if (action === 'forgot-password') {
    const email = $('#login-email').value.trim();
    if (email) { try { const ctx = await loadFirebase(); await ctx.sendPasswordResetEmail(ctx.auth, email); } catch (err) { /* generic */ } }
    toast(t('resetSent'));
  }
  else if (action === 'sign-out') {
    try { const ctx = await loadFirebase(); if (ctx) await ctx.signOut(ctx.auth); } catch (err) { /* local cleanup in auth listener */ }
  }
  else if (action === 'delete-cloud') confirmDialog(t('confirmDelete'), t('yesDelete'), async () => {
    try { const ctx = await loadFirebase(); await ctx.deleteDoc(ctx.doc(ctx.db, 'users', authUser.uid, 'data', 'state')); toast(t('saved')); }
    catch (err) { toast(t('authError')); }
  });
  else if (action === 'delete-account') confirmDialog(t('confirmDelete'), t('yesDelete'), async () => {
    try {
      const ctx = await loadFirebase();
      await ctx.deleteDoc(ctx.doc(ctx.db, 'users', authUser.uid, 'data', 'state'));
      await ctx.auth.currentUser.delete();
    } catch (err) { toast(t('authError')); }
  });
  else if (action === 'pin-set') {
    if (!crypto.subtle) { toast(t('authError')); return; }
    simpleForm(t('pinLock'), [
      { id: 'pin', label: t('pinEnter') + ' (4+)', type: 'password', required: true },
      { id: 'pin2', label: t('pinEnter') + ' ✓', type: 'password', required: true }
    ], async (v) => {
      if (v.pin.length < 4 || v.pin !== v.pin2) { toast(t('pinWrong')); return; }
      await setPin(v.pin); sessionStorage.setItem('ft.unlocked', '1');
      closeModal(); toast(t('saved')); render(); resetLockTimer();
    });
  }
  else if (action === 'pin-off') {
    simpleForm(t('pinOff'), [{ id: 'pin', label: t('pinEnter'), type: 'password', required: true }], async (v) => {
      if (await verifyPin(v.pin)) {
        localStorage.removeItem(LOCK_KEY); state.settings.lockEnabled = false; save();
        closeModal(); render();
      } else toast(t('pinWrong'));
    });
  }
  else if (action === 'lock-now') lockApp();
  else if (action === 'pin-forgot') confirmDialog(t('confirmWipe'), t('wipe'), () => {
    Object.keys(localStorage).filter((k) => k.startsWith('ft.')).forEach((k) => localStorage.removeItem(k));
    state = defaultState(); locked = false; save(); renderLogin();
  });
});
['pointerdown', 'keydown'].forEach((ev) => document.addEventListener(ev, resetLockTimer, { passive: true }));

/* ---------- init ---------- */
state = loadLocal(GUEST_KEY) || defaultState();
applyThemeLang();
if (state.settings.lockEnabled && localStorage.getItem(LOCK_KEY) && sessionStorage.getItem('ft.unlocked') !== '1') {
  locked = true; renderLock();
} else if (!localStorage.getItem('ft.seen')) {
  renderLogin();
} else {
  render();
}
resetLockTimer();
try {
  if (typeof Notification !== 'undefined' && Notification.permission === 'granted' && !locked) {
    const due = upcomingList().filter((r) => r.remind);
    if (due.length) new Notification(t('reminders'), { body: due.map((r) => r.name).join('، ') });
  }
} catch (e) { /* notifications optional */ }
if (firebaseConfigured()) loadFirebase().catch(() => { /* guest mode keeps working */ });
if ('serviceWorker' in navigator) {
  let swReloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (swReloaded) return; swReloaded = true; location.reload();
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
    .then((reg) => reg.update()).catch(() => {});
}
}
