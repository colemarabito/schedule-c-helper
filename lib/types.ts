export interface Business {
  name: string;
  ein?: string;
  businessType?: string;
}

export interface RawTransaction {
  date: string;
  description: string;
  amount: number;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  confidence: 'strong' | 'medium' | 'weak' | '';
  autoMatched: boolean;
}

export interface CategorySummary {
  transactions: Transaction[];
  scheduleC: Record<string, number>;
}
