import React, { useState } from 'react';
import { useFinanceStore } from '../store/financeStore';
import { formatDate, formatCurrency, getFilteredTransactions } from '../utils';
import { Transaction } from '../types';

const categories = ['Food', 'Housing', 'Transportation', 'Entertainment', 'Health', 'Utilities', 'Income', 'Other'];

const TransactionsList: React.FC = () => {
  const transactions = useFinanceStore(state => state.transactions);
  const currentRole = useFinanceStore(state => state.currentRole);
  const searchTerm = useFinanceStore(state => state.searchTerm);
  const categoryFilter = useFinanceStore(state => state.categoryFilter);
  const typeFilter = useFinanceStore(state => state.typeFilter);
  const sortBy = useFinanceStore(state => state.sortBy);
  
  const setSearchTerm = useFinanceStore(state => state.setSearchTerm);
  const setCategoryFilter = useFinanceStore(state => state.setCategoryFilter);
  const setTypeFilter = useFinanceStore(state => state.setTypeFilter);
  const setSortBy = useFinanceStore(state => state.setSortBy);
  const addTransaction = useFinanceStore(state => state.addTransaction);
  const updateTransaction = useFinanceStore(state => state.updateTransaction);
  const deleteTransaction = useFinanceStore(state => state.deleteTransaction);

  const [editingId, setEditingId] = useState<string | null>(null);
  
  // ✅ FIXED: Added explicit type annotation
  const [newTransaction, setNewTransaction] = useState<{
    date: string;
    description: string;
    category: string;
    type: 'income' | 'expense';
    amount: number;
  }>({
    date: new Date().toISOString().split('T')[0],
    description: '',
    category: categories[0],
    type: 'expense',
    amount: 0,
  });

  const filteredTransactions = getFilteredTransactions(
    transactions,
    searchTerm,
    categoryFilter,
    typeFilter,
    sortBy
  );

  const handleAddTransaction = () => {
    if (newTransaction.description && newTransaction.amount > 0) {
      addTransaction(newTransaction);
      setNewTransaction({
        date: new Date().toISOString().split('T')[0],
        description: '',
        category: categories[0],
        type: 'expense',
        amount: 0,
      });
    }
  };

  // ✅ FIXED: Added fallback for empty transactions
  const uniqueCategories = transactions.length > 0 
    ? Array.from(new Set(transactions.map(t => t.category)))
    : categories;

  return (
    <div className="bg-blue-100 rounded-xl p-6 shadow-md border border-blue-200">
      <h3 className="text-lg font-semibold text-blue-900 mb-4">Transactions</h3>
      
      <div className="mb-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-blue-900 placeholder-blue-400"
          />
          
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-blue-900"
          >
            <option value="all">All Categories</option>
            {uniqueCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as 'all' | 'income' | 'expense')}
            className="px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-blue-900"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'date' | 'amount' | 'category')}
            className="px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-blue-900"
          >
            <option value="date">Sort by Date</option>
            <option value="amount">Sort by Amount</option>
            <option value="category">Sort by Category</option>
          </select>
        </div>
        
        {currentRole === 'admin' && (
          <div className="border-t border-blue-200 pt-4">
            <h4 className="font-medium text-blue-800 mb-3">Add New Transaction</h4>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
              <input
                type="date"
                value={newTransaction.date}
                onChange={(e) => setNewTransaction({...newTransaction, date: e.target.value})}
                className="px-3 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-blue-900"
              />
              <input
                type="text"
                placeholder="Description"
                value={newTransaction.description}
                onChange={(e) => setNewTransaction({...newTransaction, description: e.target.value})}
                className="px-3 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-blue-900 placeholder-blue-400"
              />
              <select
                value={newTransaction.category}
                onChange={(e) => setNewTransaction({...newTransaction, category: e.target.value})}
                className="px-3 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-blue-900"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <select
                value={newTransaction.type}
                onChange={(e) => setNewTransaction({...newTransaction, type: e.target.value as 'income' | 'expense'})}
                className="px-3 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-blue-900"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
              <input
                type="number"
                placeholder="Amount"
                value={newTransaction.amount || ''}
                onChange={(e) => setNewTransaction({...newTransaction, amount: parseFloat(e.target.value) || 0})}
                className="px-3 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-blue-900 placeholder-blue-400"
              />
              <button
                onClick={handleAddTransaction}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-md"
              >
                Add Transaction
              </button>
            </div>
          </div>
        )}
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-blue-200">
          <thead className="bg-blue-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">Amount</th>
              {currentRole === 'admin' && <th className="px-6 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">Actions</th>}
            </tr>
          </thead>
          <tbody className="bg-blue-50 divide-y divide-blue-200">
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={currentRole === 'admin' ? 6 : 5} className="px-6 py-8 text-center text-blue-700">
                  No transactions found
                </td>
              </tr>
            ) : (
              filteredTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-blue-100 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-900">{formatDate(transaction.date)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-900">
                    {editingId === transaction.id ? (
                      <input
                        type="text"
                        defaultValue={transaction.description}
                        onBlur={(e) => {
                          updateTransaction(transaction.id, { description: e.target.value });
                          setEditingId(null);
                        }}
                        className="px-2 py-1 border border-blue-300 rounded bg-white text-blue-900"
                        autoFocus
                      />
                    ) : (
                      transaction.description
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-900">{transaction.category}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      transaction.type === 'income' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {transaction.type}
                    </span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </td>
                  {currentRole === 'admin' && (
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <button
                        onClick={() => setEditingId(transaction.id)}
                        className="text-blue-600 hover:text-blue-900 font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteTransaction(transaction.id)}
                        className="text-red-600 hover:text-red-900 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsList;