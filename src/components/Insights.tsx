import React from 'react';
import { useFinanceStore } from '../store/financeStore';
import { getCategoryBreakdown, getMonthlyTrend, formatCurrency } from '../utils';

const Insights: React.FC = () => {
  const transactions = useFinanceStore(state => state.transactions);
  const categoryData = getCategoryBreakdown(transactions);
  const monthlyTrend = getMonthlyTrend(transactions);
  
  const { income, expenses } = transactions.reduce(
    (acc, t) => {
      if (t.type === 'income') acc.income += t.amount;
      else acc.expenses += t.amount;
      return acc;
    },
    { income: 0, expenses: 0 }
  );

  const highestCategory = categoryData[0];
  const currentMonth = monthlyTrend[monthlyTrend.length - 1];
  const previousMonth = monthlyTrend[monthlyTrend.length - 2];
  const monthlyChange = previousMonth 
    ? ((currentMonth.balance - previousMonth.balance) / Math.abs(previousMonth.balance)) * 100 
    : 0;
  
  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;
  const totalIncome = income;
  const totalExpenses = expenses;
  const activeCategories = new Set(transactions.map(t => t.category)).size;

  return (
    <div className="bg-blue-100 rounded-xl p-6 shadow-md border border-blue-200 mb-8">
      <h3 className="text-lg font-semibold text-blue-900 mb-4">Financial Insights</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-100 to-blue-200 p-4 rounded-lg border border-blue-300">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-blue-800">Highest Spending</p>
              <p className="text-lg font-semibold text-blue-900 mt-1">
                {highestCategory ? highestCategory.category : 'N/A'}
              </p>
              <p className="text-sm text-blue-700">
                {highestCategory ? formatCurrency(highestCategory.amount) : '$0'}
              </p>
            </div>
            <span className="text-2xl text-blue-600">🛍️</span>
          </div>
        </div>

        <div className={`bg-gradient-to-br p-4 rounded-lg border ${
          monthlyChange >= 0 
            ? 'from-green-100 to-green-200 border-green-300' 
            : 'from-red-100 to-red-200 border-red-300'
        }`}>
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-sm font-medium ${
                monthlyChange >= 0 ? 'text-green-800' : 'text-red-800'
              }`}>Monthly Change</p>
              <p className={`text-lg font-semibold mt-1 ${
                monthlyChange >= 0 ? 'text-green-900' : 'text-red-900'
              }`}>
                {monthlyChange >= 0 ? '+' : ''}
                {monthlyChange.toFixed(1)}%
              </p>
              <p className={`text-sm ${
                monthlyChange >= 0 ? 'text-green-700' : 'text-red-700'
              }`}>
                vs last month
              </p>
            </div>
            <span className="text-2xl">{monthlyChange >= 0 ? '📈' : '📉'}</span>
          </div>
        </div>

        <div className={`bg-gradient-to-br p-4 rounded-lg border ${
          savingsRate >= 20 
            ? 'from-green-100 to-green-200 border-green-300' 
            : savingsRate >= 10 
            ? 'from-yellow-100 to-yellow-200 border-yellow-300'
            : 'from-red-100 to-red-200 border-red-300'
        }`}>
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-sm font-medium ${
                savingsRate >= 20 
                  ? 'text-green-800' 
                  : savingsRate >= 10 
                  ? 'text-yellow-800'
                  : 'text-red-800'
              }`}>Savings Rate</p>
              <p className={`text-lg font-semibold mt-1 ${
                savingsRate >= 20 
                  ? 'text-green-900' 
                  : savingsRate >= 10 
                  ? 'text-yellow-900'
                  : 'text-red-900'
              }`}>
                {savingsRate.toFixed(1)}%
              </p>
              <p className={`text-sm ${
                savingsRate >= 20 
                  ? 'text-green-700' 
                  : savingsRate >= 10 
                  ? 'text-yellow-700'
                  : 'text-red-700'
              }`}>
                of income saved
              </p>
            </div>
            <span className="text-2xl">💵</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-100 to-green-200 p-4 rounded-lg border border-green-300">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-green-800">Total Income</p>
              <p className="text-lg font-semibold text-green-900 mt-1">
                {formatCurrency(totalIncome)}
              </p>
              <p className="text-sm text-green-700">All time</p>
            </div>
            <span className="text-2xl">💵</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-100 to-blue-200 p-4 rounded-lg border border-blue-300">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-blue-800">Total Expenses</p>
              <p className="text-lg font-semibold text-blue-900 mt-1">
                {formatCurrency(totalExpenses)}
              </p>
              <p className="text-sm text-blue-700">All time</p>
            </div>
            <span className="text-2xl">📊</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-100 to-purple-200 p-4 rounded-lg border border-purple-300">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-purple-800">Active Categories</p>
              <p className="text-lg font-semibold text-purple-900 mt-1">
                {activeCategories}
              </p>
              <p className="text-sm text-purple-700">Categories used</p>
            </div>
            <span className="text-2xl">🏷️</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;