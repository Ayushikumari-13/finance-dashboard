import React from 'react';
import SummaryCards from './components/SummaryCards';
import FinanceCharts from './components/FinanceCharts';
import TransactionsList from './components/TransactionsList';
import Insights from './components/Insights';
import RoleSelector from './components/RoleSelector';
import { useFinanceStore } from './store/financeStore';

function App(): JSX.Element {
  const transactions = useFinanceStore(state => state.transactions);

  return (
    <div className="min-h-screen bg-blue-50">
      <header className="bg-blue-600 shadow-lg border-b border-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Finance Dashboard</h1>
              <p className="text-sm text-blue-100 mt-1">Track and manage your financial activity</p>
            </div>
            <div className="text-4xl text-white">📊</div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <RoleSelector />
        <SummaryCards />
        <FinanceCharts />
        <Insights />
        <div className="mt-8">
          <TransactionsList />
        </div>
        {transactions.length === 0 && (
          <div className="mt-8 bg-blue-100 border border-blue-300 rounded-xl p-6 text-center">
            <p className="text-blue-800 font-medium">No transactions available. Start by adding some transactions!</p>
          </div>
        )}
      </main>

      <footer className="bg-blue-600 border-t border-blue-700 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-white">
            © 2024 Finance Dashboard. Built with React, TypeScript & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;