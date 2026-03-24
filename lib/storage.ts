import { Business, Transaction } from './types';

const BUSINESS_KEY = 'schedule_c_business';
const RULES_KEY = 'schedule_c_rules';
const REPORTS_KEY = 'schedule_c_reports';

// ── Business Info ───────────────────────────────────────────────────────────

export function getBusiness(): Business | null {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem(BUSINESS_KEY);
  return data ? JSON.parse(data) : null;
}

export function saveBusiness(business: Business): void {
  localStorage.setItem(BUSINESS_KEY, JSON.stringify(business));
}

// ── Learned Rules ───────────────────────────────────────────────────────────

export function getLearnedRules(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const data = localStorage.getItem(RULES_KEY);
  return data ? JSON.parse(data) : {};
}

export function saveLearnedRules(rules: Record<string, string>): void {
  localStorage.setItem(RULES_KEY, JSON.stringify(rules));
}

// ── Saved Reports ───────────────────────────────────────────────────────────

export interface SavedReport {
  id: string;
  label: string;
  filename: string;
  transactions: Transaction[];
  savedAt: string;
}

export function getReports(): SavedReport[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(REPORTS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveReport(report: SavedReport): void {
  const reports = getReports();
  const idx = reports.findIndex((r) => r.id === report.id);
  if (idx >= 0) reports[idx] = report;
  else reports.push(report);
  localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
}

export function deleteReport(id: string): void {
  const reports = getReports().filter((r) => r.id !== id);
  localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
}

export function clearAllData(): void {
  localStorage.removeItem(BUSINESS_KEY);
  localStorage.removeItem(RULES_KEY);
  localStorage.removeItem(REPORTS_KEY);
}
