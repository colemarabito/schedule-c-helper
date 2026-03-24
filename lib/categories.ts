import { Transaction, CategorySummary } from './types';

// ── Schedule C Line Items ───────────────────────────────────────────────────

export const SCHEDULE_C_LINES: [string, string][] = [
  ['1', 'Gross receipts or sales'],
  ['2', 'Returns and allowances'],
  ['6', 'Other income'],
  ['8', 'Advertising'],
  ['9', 'Car and truck expenses'],
  ['10', 'Commissions and fees'],
  ['11', 'Contract labor'],
  ['13', 'Depreciation'],
  ['14', 'Employee benefit programs'],
  ['15', 'Insurance (other than health)'],
  ['16a', 'Mortgage interest'],
  ['16b', 'Other interest'],
  ['17', 'Legal and professional services'],
  ['18', 'Office expense'],
  ['20a', 'Rent — vehicles, machinery, equipment'],
  ['20b', 'Rent — other business property'],
  ['21', 'Repairs and maintenance'],
  ['22', 'Supplies'],
  ['23', 'Taxes and licenses'],
  ['24a', 'Travel'],
  ['24b', 'Deductible meals'],
  ['25', 'Utilities'],
  ['26', 'Wages'],
  ['27', 'Other expenses'],
];

export const ALL_CATEGORIES = SCHEDULE_C_LINES.map(
  ([num, name]) => `Line ${num}: ${name}`
);

// ── Raw category → Schedule C line mapping ──────────────────────────────────

const SCHEDULE_C_MAP: Record<string, [string, string]> = {
  'Business Income': ['1', 'Gross receipts or sales'],
  'Sales': ['1', 'Gross receipts or sales'],
  'Refund': ['2', 'Returns and allowances'],
  'Other Income': ['6', 'Other income'],
  'Advertising': ['8', 'Advertising'],
  'Car & Truck': ['9', 'Car and truck expenses'],
  'Gas & Fuel': ['9', 'Car and truck expenses'],
  'Commissions': ['10', 'Commissions and fees'],
  'Processing Fees': ['10', 'Commissions and fees'],
  'Contract Labor': ['11', 'Contract labor'],
  'Freelancer': ['11', 'Contract labor'],
  'Depreciation': ['13', 'Depreciation'],
  'Employee Benefits': ['14', 'Employee benefit programs'],
  'Insurance': ['15', 'Insurance (other than health)'],
  'Mortgage Interest': ['16a', 'Mortgage interest'],
  'Other Interest': ['16b', 'Other interest'],
  'Legal & Professional': ['17', 'Legal and professional services'],
  'Office Expense': ['18', 'Office expense'],
  'Equipment Rental': ['20a', 'Rent — vehicles, machinery, equipment'],
  'Rent': ['20b', 'Rent — other business property'],
  'Repairs & Maintenance': ['21', 'Repairs and maintenance'],
  'Supplies': ['22', 'Supplies'],
  'Taxes & Licenses': ['23', 'Taxes and licenses'],
  'Travel': ['24a', 'Travel'],
  'Meals': ['24b', 'Deductible meals'],
  'Utilities': ['25', 'Utilities'],
  'Wages': ['26', 'Wages'],
  'Other Expense': ['27', 'Other expenses'],
  'Bank Fees': ['27', 'Other expenses'],
  'Transfer': ['27', 'Other expenses'],
};

// ── Built-in keyword rules ──────────────────────────────────────────────────

const BUILTIN_RULES: [string, string][] = [
  // ── Business Income ───────────────────────────────────────────────────
  ['deposit', 'Business Income'],
  ['payment received', 'Business Income'],
  ['client payment', 'Business Income'],
  ['invoice', 'Business Income'],
  ['stripe', 'Business Income'],
  ['square', 'Business Income'],
  ['shopify', 'Business Income'],
  ['paypal transfer', 'Business Income'],
  ['merchant deposit', 'Business Income'],
  ['ach credit', 'Business Income'],
  ['direct deposit', 'Business Income'],
  ['wire transfer in', 'Business Income'],
  ['zelle from', 'Business Income'],
  ['venmo from', 'Business Income'],
  ['mobile check deposit', 'Business Income'],
  ['interest payment', 'Other Income'],
  ['interest earned', 'Other Income'],
  ['refund', 'Refund'],
  ['return', 'Refund'],
  ['cashback', 'Other Income'],
  ['reward', 'Other Income'],

  // ── Advertising (Line 8) ──────────────────────────────────────────────
  ['google ads', 'Advertising'],
  ['facebook ads', 'Advertising'],
  ['meta ads', 'Advertising'],
  ['instagram', 'Advertising'],
  ['tiktok ads', 'Advertising'],
  ['linkedin', 'Advertising'],
  ['yelp', 'Advertising'],
  ['mailchimp', 'Advertising'],
  ['constant contact', 'Advertising'],
  ['hubspot', 'Advertising'],
  ['canva', 'Advertising'],
  ['vistaprint', 'Advertising'],
  ['print shop', 'Advertising'],
  ['advertising', 'Advertising'],
  ['marketing', 'Advertising'],
  ['promo', 'Advertising'],
  ['wix', 'Advertising'],
  ['squarespace', 'Advertising'],
  ['godaddy', 'Advertising'],
  ['domain', 'Advertising'],
  ['hosting', 'Advertising'],

  // ── Car & Truck (Line 9) ──────────────────────────────────────────────
  ['gas station', 'Car & Truck'],
  ['shell oil', 'Car & Truck'],
  ['speedway', 'Car & Truck'],
  ['bp ', 'Car & Truck'],
  ['chevron', 'Car & Truck'],
  ['exxon', 'Car & Truck'],
  ['mobil', 'Car & Truck'],
  ['sunoco', 'Car & Truck'],
  ['wawa', 'Car & Truck'],
  ['sheetz', 'Car & Truck'],
  ['kwik trip', 'Car & Truck'],
  ['circle k', 'Car & Truck'],
  ['pilot ', 'Car & Truck'],
  ['loves travel', 'Car & Truck'],
  ['car wash', 'Car & Truck'],
  ['parking', 'Car & Truck'],
  ['toll', 'Car & Truck'],
  ['ez pass', 'Car & Truck'],
  ['uber', 'Car & Truck'],
  ['lyft', 'Car & Truck'],
  ['oil change', 'Car & Truck'],
  ['jiffy lube', 'Car & Truck'],
  ['tire', 'Car & Truck'],
  ['auto parts', 'Car & Truck'],
  ['autozone', 'Car & Truck'],
  ['oreilly', 'Car & Truck'],
  ["o'reilly", 'Car & Truck'],
  ['napa ', 'Car & Truck'],
  ['mileage', 'Car & Truck'],

  // ── Commissions & Fees (Line 10) ──────────────────────────────────────
  ['processing fee', 'Processing Fees'],
  ['transaction fee', 'Processing Fees'],
  ['merchant fee', 'Processing Fees'],
  ['stripe fee', 'Processing Fees'],
  ['square fee', 'Processing Fees'],
  ['paypal fee', 'Processing Fees'],
  ['commission', 'Commissions'],
  ['referral fee', 'Commissions'],
  ['platform fee', 'Commissions'],
  ['fiverr', 'Commissions'],
  ['etsy fee', 'Commissions'],

  // ── Contract Labor (Line 11) ──────────────────────────────────────────
  ['contractor', 'Contract Labor'],
  ['freelance', 'Freelancer'],
  ['upwork', 'Contract Labor'],
  ['toptal', 'Contract Labor'],
  ['1099', 'Contract Labor'],
  ['subcontract', 'Contract Labor'],

  // ── Insurance (Line 15) ───────────────────────────────────────────────
  ['insurance', 'Insurance'],
  ['state farm', 'Insurance'],
  ['allstate', 'Insurance'],
  ['progressive', 'Insurance'],
  ['nationwide', 'Insurance'],
  ['geico', 'Insurance'],
  ['liberty mutual', 'Insurance'],
  ['travelers', 'Insurance'],
  ['hartford', 'Insurance'],
  ['premium', 'Insurance'],
  ['liability', 'Insurance'],
  ['workers comp', 'Insurance'],

  // ── Interest (Lines 16a, 16b) ─────────────────────────────────────────
  ['mortgage', 'Mortgage Interest'],
  ['loan pmt', 'Other Interest'],
  ['loan pay', 'Other Interest'],
  ['loan interest', 'Other Interest'],
  ['credit card interest', 'Other Interest'],
  ['finance charge', 'Other Interest'],

  // ── Legal & Professional (Line 17) ────────────────────────────────────
  ['attorney', 'Legal & Professional'],
  ['lawyer', 'Legal & Professional'],
  ['law firm', 'Legal & Professional'],
  ['legal', 'Legal & Professional'],
  ['accountant', 'Legal & Professional'],
  ['cpa', 'Legal & Professional'],
  ['tax prep', 'Legal & Professional'],
  ['bookkeep', 'Legal & Professional'],
  ['quickbooks', 'Legal & Professional'],
  ['turbotax', 'Legal & Professional'],
  ['h&r block', 'Legal & Professional'],
  ['consultant', 'Legal & Professional'],
  ['notary', 'Legal & Professional'],
  ['filing fee', 'Legal & Professional'],

  // ── Office Expense (Line 18) ──────────────────────────────────────────
  ['office depot', 'Office Expense'],
  ['staples', 'Office Expense'],
  ['paper', 'Office Expense'],
  ['ink', 'Office Expense'],
  ['toner', 'Office Expense'],
  ['printer', 'Office Expense'],
  ['microsoft', 'Office Expense'],
  ['adobe', 'Office Expense'],
  ['zoom', 'Office Expense'],
  ['slack', 'Office Expense'],
  ['dropbox', 'Office Expense'],
  ['google workspace', 'Office Expense'],
  ['icloud', 'Office Expense'],
  ['software', 'Office Expense'],
  ['subscription', 'Office Expense'],
  ['saas', 'Office Expense'],
  ['postage', 'Office Expense'],
  ['usps', 'Office Expense'],
  ['ups ', 'Office Expense'],
  ['fedex', 'Office Expense'],
  ['shipping', 'Office Expense'],

  // ── Rent (Lines 20a, 20b) ────────────────────────────────────────────
  ['equipment rental', 'Equipment Rental'],
  ['lease payment', 'Rent'],
  ['rent ', 'Rent'],
  ['coworking', 'Rent'],
  ['wework', 'Rent'],
  ['regus', 'Rent'],
  ['office space', 'Rent'],
  ['storage unit', 'Rent'],

  // ── Repairs & Maintenance (Line 21) ───────────────────────────────────
  ['repair', 'Repairs & Maintenance'],
  ['maintenance', 'Repairs & Maintenance'],
  ['handyman', 'Repairs & Maintenance'],
  ['hvac', 'Repairs & Maintenance'],
  ['plumb', 'Repairs & Maintenance'],
  ['home depot', 'Repairs & Maintenance'],
  ['lowes', 'Repairs & Maintenance'],
  ["lowe's", 'Repairs & Maintenance'],
  ['ace hardware', 'Repairs & Maintenance'],
  ['menards', 'Repairs & Maintenance'],

  // ── Supplies (Line 22) ────────────────────────────────────────────────
  ['amazon', 'Supplies'],
  ['walmart', 'Supplies'],
  ['target', 'Supplies'],
  ['costco', 'Supplies'],
  ['sams club', 'Supplies'],
  ["sam's club", 'Supplies'],
  ['dollar general', 'Supplies'],
  ['dollar tree', 'Supplies'],
  ['supply', 'Supplies'],
  ['material', 'Supplies'],

  // ── Taxes & Licenses (Line 23) ────────────────────────────────────────
  ['tax payment', 'Taxes & Licenses'],
  ['property tax', 'Taxes & Licenses'],
  ['sales tax', 'Taxes & Licenses'],
  ['license', 'Taxes & Licenses'],
  ['permit', 'Taxes & Licenses'],
  ['registration', 'Taxes & Licenses'],
  ['county treasurer', 'Taxes & Licenses'],
  ['secretary of state', 'Taxes & Licenses'],
  ['irs ', 'Taxes & Licenses'],
  ['franchise tax', 'Taxes & Licenses'],

  // ── Travel (Line 24a) ────────────────────────────────────────────────
  ['airline', 'Travel'],
  ['delta', 'Travel'],
  ['united', 'Travel'],
  ['american air', 'Travel'],
  ['southwest', 'Travel'],
  ['jetblue', 'Travel'],
  ['frontier', 'Travel'],
  ['spirit air', 'Travel'],
  ['hotel', 'Travel'],
  ['marriott', 'Travel'],
  ['hilton', 'Travel'],
  ['hyatt', 'Travel'],
  ['airbnb', 'Travel'],
  ['vrbo', 'Travel'],
  ['booking.com', 'Travel'],
  ['expedia', 'Travel'],
  ['rental car', 'Travel'],
  ['hertz', 'Travel'],
  ['enterprise', 'Travel'],
  ['avis', 'Travel'],
  ['budget rent', 'Travel'],
  ['tsa ', 'Travel'],

  // ── Meals (Line 24b) ─────────────────────────────────────────────────
  ['restaurant', 'Meals'],
  ['mcdonald', 'Meals'],
  ['starbucks', 'Meals'],
  ['chipotle', 'Meals'],
  ['subway', 'Meals'],
  ['chick-fil', 'Meals'],
  ['panera', 'Meals'],
  ['wendy', 'Meals'],
  ['burger', 'Meals'],
  ['pizza', 'Meals'],
  ['doordash', 'Meals'],
  ['grubhub', 'Meals'],
  ['uber eats', 'Meals'],
  ['instacart', 'Meals'],
  ['catering', 'Meals'],
  ['diner', 'Meals'],
  ['cafe', 'Meals'],
  ['coffee', 'Meals'],
  ['bakery', 'Meals'],
  ['grill', 'Meals'],

  // ── Utilities (Line 25) ──────────────────────────────────────────────
  ['electric', 'Utilities'],
  ['gas bill', 'Utilities'],
  ['water', 'Utilities'],
  ['sewer', 'Utilities'],
  ['internet', 'Utilities'],
  ['comcast', 'Utilities'],
  ['xfinity', 'Utilities'],
  ['spectrum', 'Utilities'],
  ['at&t', 'Utilities'],
  ['att ', 'Utilities'],
  ['verizon', 'Utilities'],
  ['t-mobile', 'Utilities'],
  ['phone', 'Utilities'],
  ['utility', 'Utilities'],
  ['duke energy', 'Utilities'],
  ['pg&e', 'Utilities'],
  ['con edison', 'Utilities'],
  ['trash', 'Utilities'],
  ['waste manage', 'Utilities'],

  // ── Wages (Line 26) ──────────────────────────────────────────────────
  ['payroll', 'Wages'],
  ['gusto', 'Wages'],
  ['adp ', 'Wages'],
  ['paychex', 'Wages'],
  ['salary', 'Wages'],
  ['wage', 'Wages'],
  ['employee pay', 'Wages'],

  // ── Other / Transfers ─────────────────────────────────────────────────
  ['bank fee', 'Bank Fees'],
  ['monthly fee', 'Bank Fees'],
  ['service charge', 'Bank Fees'],
  ['overdraft', 'Bank Fees'],
  ['nsf fee', 'Bank Fees'],
  ['wire fee', 'Bank Fees'],
  ['transfer', 'Transfer'],
  ['xfer', 'Transfer'],
  ['zelle', 'Other Expense'],
  ['venmo', 'Other Expense'],
  ['cashapp', 'Other Expense'],
  ['cash app', 'Other Expense'],
  ['credit card', 'Other Expense'],
  ['crdtcard', 'Other Expense'],
  ['ccpymt', 'Other Expense'],
  ['onlinepayment', 'Other Expense'],
  ['autopay', 'Other Expense'],
  ['bill pay', 'Other Expense'],
  ['coinbase', 'Other Expense'],
  ['robinhood', 'Other Expense'],
  ['payment', 'Other Expense'],
  ['pmt', 'Other Expense'],
];

// ── Keyword fallback guesser ────────────────────────────────────────────────

const KEYWORD_GUESSES: [RegExp, string][] = [
  [/\bloan\b/, 'Other Interest'],
  [/\bgas\b/, 'Car & Truck'],
  [/\bfuel\b/, 'Car & Truck'],
  [/\binsurance\b/, 'Insurance'],
  [/\bins\b/, 'Insurance'],
  [/\bpurchase\b/, 'Supplies'],
  [/\bbuy\b/, 'Supplies'],
  [/\btax\b/, 'Taxes & Licenses'],
  [/\bservice\b/, 'Repairs & Maintenance'],
  [/\brepair\b/, 'Repairs & Maintenance'],
  [/\bsubscri/, 'Office Expense'],
];

// ── Categorization ──────────────────────────────────────────────────────────

function toScheduleC(rawCategory: string): string | null {
  const entry = SCHEDULE_C_MAP[rawCategory];
  if (entry) return `Line ${entry[0]}: ${entry[1]}`;
  return null;
}

export function matchCategory(
  description: string,
  learnedRules: Record<string, string>
): string | null {
  const descLower = description.toLowerCase();

  for (const [pattern, category] of Object.entries(learnedRules)) {
    if (descLower.includes(pattern.toLowerCase())) {
      return category;
    }
  }

  for (const [pattern, rawCat] of BUILTIN_RULES) {
    if (descLower.includes(pattern)) {
      return toScheduleC(rawCat) || rawCat;
    }
  }

  for (const [regex, rawCat] of KEYWORD_GUESSES) {
    if (regex.test(descLower)) {
      return toScheduleC(rawCat) || rawCat;
    }
  }

  return null;
}

// ── Build category summaries ────────────────────────────────────────────────

export function buildCategorySummary(
  transactions: Transaction[]
): CategorySummary {
  const summary: CategorySummary = { transactions, scheduleC: {} };

  for (const txn of transactions) {
    if (txn.category?.startsWith('Line ')) {
      const lineNum = txn.category.split(':')[0].replace('Line ', '');
      summary.scheduleC[lineNum] = (summary.scheduleC[lineNum] || 0) + txn.amount;
    }
  }

  return summary;
}
