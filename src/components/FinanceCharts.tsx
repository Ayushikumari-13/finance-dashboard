import React from 'react';
import { useFinanceStore } from '../store/financeStore';
import { getMonthlyTrend, getCategoryBreakdown, formatCurrency } from '../utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#1E40AF', '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE', '#DBEAFE', '#EFF6FF', '#1E3A8A'];

const FinanceCharts: React.FC = () => {
  const transactions = useFinanceStore(state => state.transactions);
  const monthlyData = getMonthlyTrend(transactions);
  const categoryData = getCategoryBreakdown(transactions);

  const totalExpenses = categoryData.reduce((sum, cat) => sum + cat.amount, 0);

  if (transactions.length === 0) {
    return (
      <div className="bg-blue-100 rounded-xl p-6 shadow-md border border-blue-200 mb-8">
        <p className="text-blue-700 text-center py-8">No data available for charts</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="bg-blue-100 rounded-xl p-6 shadow-md border border-blue-200">
        <h3 className="text-lg font-semibold text-blue-900 mb-4">Balance Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#93C5FD" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#1E3A8A' }} />
            <YAxis tick={{ fontSize: 12, fill: '#1E3A8A' }} />
            <Tooltip formatter={(value: number) => formatCurrency(value)} />
            <Legend />
            <Line type="monotone" dataKey="income" stroke="#10B981" strokeWidth={2} name="Income" />
            <Line type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2} name="Expenses" />
            <Line type="monotone" dataKey="balance" stroke="#1E40AF" strokeWidth={3} name="Balance" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-blue-100 rounded-xl p-6 shadow-md border border-blue-200">
        <h3 className="text-lg font-semibold text-blue-900 mb-4">Spending by Category</h3>
        {categoryData.length > 0 ? (
          <>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="amount"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ category, percent }) => `${category}: ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 text-sm text-blue-800">
              <p className="font-medium">Total Expenses: {formatCurrency(totalExpenses)}</p>
            </div>
          </>
        ) : (
          <p className="text-blue-700 text-center py-8">No expense data available</p>
        )}
      </div>
    </div>
  );
};

export default FinanceCharts;