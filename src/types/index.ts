export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  type: 'income' | 'expense';
  amount: number;
}

export type UserRole = 'viewer' | 'admin';

export interface SummaryCard {
  title: string;
  value: number;
  type: 'balance' | 'income' | 'expense';
}