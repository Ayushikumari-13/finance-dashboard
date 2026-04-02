import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Transaction, UserRole } from '../types';

interface FinanceState {
  transactions: Transaction[];
  currentRole: UserRole;
  searchTerm: string;
  categoryFilter: string;
  typeFilter: 'all' | 'income' | 'expense';
  sortBy: 'date' | 'amount' | 'category';
  
  setCurrentRole: (role: UserRole) => void;
  setSearchTerm: (term: string) => void;
  setCategoryFilter: (category: string) => void;
  setTypeFilter: (type: 'all' | 'income' | 'expense') => void;
  setSortBy: (sort: 'date' | 'amount' | 'category') => void;
  
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
}

const mockTransactions: Transaction[] = [
  { id: '1', date: '2024-01-15', description: 'Salary', category: 'Income', type: 'income', amount: 5000 },
  { id: '2', date: '2024-01-16', description: 'Rent', category: 'Housing', type: 'expense', amount: 1500 },
  { id: '3', date: '2024-01-17', description: 'Groceries', category: 'Food', type: 'expense', amount: 300 },
  { id: '4', date: '2024-01-18', description: 'Electricity', category: 'Utilities', type: 'expense', amount: 100 },
  { id: '5', date: '2024-01-20', description: 'Freelance', category: 'Income', type: 'income', amount: 800 },
  { id: '6', date: '2024-01-21', description: 'Netflix', category: 'Entertainment', type: 'expense', amount: 15 },
  { id: '7', date: '2024-01-22', description: 'Gas', category: 'Transportation', type: 'expense', amount: 60 },
  { id: '8', date: '2024-01-23', description: 'Restaurant', category: 'Food', type: 'expense', amount: 45 },
  { id: '9', date: '2024-01-25', description: 'Gym', category: 'Health', type: 'expense', amount: 50 },
  { id: '10', date: '2024-01-26', description: 'Interest', category: 'Income', type: 'income', amount: 25 },
];

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      transactions: mockTransactions,
      currentRole: 'viewer',
      searchTerm: '',
      categoryFilter: 'all',
      typeFilter: 'all',
      sortBy: 'date',
      
      setCurrentRole: (role) => set({ currentRole: role }),
      setSearchTerm: (term) => set({ searchTerm: term }),
      setCategoryFilter: (category) => set({ categoryFilter: category }),
      setTypeFilter: (type) => set({ typeFilter: type }),
      setSortBy: (sort) => set({ sortBy: sort }),
      
      addTransaction: (transaction) => {
        const newTransaction: Transaction = {
          ...transaction,
          id: Date.now().toString(),
        };
        set((state) => ({
          transactions: [...state.transactions, newTransaction],
        }));
      },
      
      updateTransaction: (id, updates) => {
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        }));
      },
      
      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        }));
      },
    }),
    {
      name: 'finance-dashboard-storage',
    }
  )
);