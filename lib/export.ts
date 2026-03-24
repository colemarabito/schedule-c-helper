import writeXlsxFile from 'write-excel-file/browser';
import { Transaction } from './types';
import { SCHEDULE_C_LINES } from './categories';

type Cell = {
  value: string | number | boolean | null | undefined;
  type?: typeof String | typeof Number;
  fontWeight?: 'bold';
  fontSize?: number;
  color?: string;
  backgroundColor?: string;
  align?: 'left' | 'center' | 'right';
};

type Row = Cell[];

const greenHdr = (value: string): Cell => ({
  value,
  fontWeight: 'bold',
  backgroundColor: '#2563EB',
  color: '#FFFFFF',
});

const boldCell = (value: string | number | null): Cell => ({
  value,
  fontWeight: 'bold',
});

function padRow(row: Row, cols: number): Row {
  while (row.length < cols) row.push({ value: null });
  return row;
}

export async function exportExcel(
  transactions: Transaction[],
  categoryTotals: Record<string, number>,
  filename: string
) {
  const allSheets: Row[][] = [];
  const sheetNames: string[] = [];
  const allColumns: { width: number }[][] = [];

  // ── Summary sheet ─────────────────────────────────────────────────────
  const sumCols = 3;
  const sumRows: Row[] = [];

  sumRows.push(padRow([greenHdr('Line'), greenHdr('Category'), greenHdr('Amount')], sumCols));

  for (const [lineNum, lineName] of SCHEDULE_C_LINES) {
    const val = categoryTotals[lineNum] || 0;
    if (val) {
      sumRows.push(padRow([
        { value: lineNum },
        { value: lineName },
        { value: val, type: Number },
      ], sumCols));
    }
  }

  sumRows.push(padRow([], sumCols));

  const totalIncome = (categoryTotals['1'] || 0) + (categoryTotals['6'] || 0) - Math.abs(categoryTotals['2'] || 0);
  const totalExpenses = Object.entries(categoryTotals)
    .filter(([k]) => !['1', '2', '6'].includes(k))
    .reduce((s, [, v]) => s + v, 0);

  sumRows.push(padRow([
    { value: null },
    boldCell('NET PROFIT (Line 31)'),
    { value: totalIncome + totalExpenses, type: Number, fontWeight: 'bold' },
  ], sumCols));

  allSheets.push(sumRows);
  sheetNames.push('Schedule C Summary');
  allColumns.push([{ width: 8 }, { width: 40 }, { width: 15 }]);

  // ── Transactions sheet ────────────────────────────────────────────────
  const txnCols = 5;
  const txnRows: Row[] = [];

  txnRows.push([
    greenHdr('Date'),
    greenHdr('Description'),
    greenHdr('Amount'),
    greenHdr('Category'),
    greenHdr('Confidence'),
  ]);

  for (const txn of transactions) {
    txnRows.push([
      { value: txn.date },
      { value: txn.description },
      { value: txn.amount, type: Number },
      { value: txn.category },
      { value: txn.confidence || '' },
    ]);
  }

  allSheets.push(txnRows);
  sheetNames.push('All Transactions');
  allColumns.push([
    { width: 12 },
    { width: 40 },
    { width: 15 },
    { width: 35 },
    { width: 12 },
  ]);

  const baseName = filename.replace(/\.pdf$/i, '');
  await writeXlsxFile(allSheets as Parameters<typeof writeXlsxFile>[0], {
    sheets: sheetNames,
    columns: allColumns,
    fileName: `${baseName}_schedule_c.xlsx`,
  });
}

export function exportCSV(
  transactions: Transaction[],
  categoryTotals: Record<string, number>,
  filename: string
) {
  const rows: string[][] = [];

  rows.push(['Schedule C Summary']);
  rows.push(['Line', 'Category', 'Amount']);

  for (const [lineNum, lineName] of SCHEDULE_C_LINES) {
    const val = categoryTotals[lineNum] || 0;
    if (val) rows.push([lineNum, lineName, val.toFixed(2)]);
  }

  rows.push([]);
  rows.push([]);
  rows.push(['All Transactions']);
  rows.push(['Date', 'Description', 'Amount', 'Category', 'Confidence']);
  for (const txn of transactions) {
    rows.push([txn.date, txn.description, txn.amount.toFixed(2), txn.category, txn.confidence]);
  }

  const csvEscape = (s: string): string => {
    let escaped = String(s).replace(/"/g, '""');
    if (/^[=+\-@\t\r]/.test(escaped)) escaped = "'" + escaped;
    return `"${escaped}"`;
  };
  const csvContent = rows.map((r) => r.map((c) => csvEscape(c)).join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename.replace(/\.pdf$/i, '')}_schedule_c.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
