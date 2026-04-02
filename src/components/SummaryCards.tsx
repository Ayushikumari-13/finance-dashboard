import React from 'react';
import { useFinanceStore } from '../store/financeStore';
import { calculateSummary, formatCurrency } from '../utils';
import { SummaryCard } from '../types';

const SummaryCards: React.FC = () => {
  const transactions = useFinanceStore(state => state.transactions);
  const { balance, income, expenses } = calculateSummary(transactions);

  const cards: SummaryCard[] = [
    { title: 'Total Balance', value: balance, type: 'balance' },
    { title: 'Total Income', value: income, type: 'income' },
    { title: 'Total Expenses', value: expenses, type: 'expense' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {cards.map((card) => {
        const colorClass = 
          card.type === 'balance' 
            ? 'bg-blue-100 border-blue-300' 
            : card.type === 'income' 
            ? 'bg-green-100 border-green-300' 
            : 'bg-red-100 border-red-300';
        
        const icon = 
          card.type === 'balance' 
            ? '💰' 
            : card.type === 'income' 
            ? '⬆️' 
            : '⬇️';

        return (
          <div 
            key={card.title} 
            className={`rounded-xl p-6 border-2 ${colorClass} transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-800 mb-1">{card.title}</p>
                <p className={`text-3xl font-bold ${
                  card.type === 'balance' ? 'text-blue-900' : 
                  card.type === 'income' ? 'text-green-900' : 'text-red-900'
                }`}>
                  {formatCurrency(Math.abs(card.value))}
                </p>
              </div>
              <div className="text-4xl opacity-80">{icon}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SummaryCards;