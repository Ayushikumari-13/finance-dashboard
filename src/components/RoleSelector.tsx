import React from 'react';
import { useFinanceStore } from '../store/financeStore';
import { UserRole } from '../types';

const RoleSelector: React.FC = () => {
  const currentRole = useFinanceStore(state => state.currentRole);
  const setCurrentRole = useFinanceStore(state => state.setCurrentRole);

  return (
    <div className="bg-blue-100 rounded-xl p-4 shadow-md border border-blue-200 mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-blue-900">User Role</h3>
          <p className="text-sm text-blue-700">
            Current role: <span className="font-medium capitalize text-blue-900">{currentRole}</span>
          </p>
          <p className="text-xs text-blue-600 mt-1">
            {currentRole === 'viewer' 
              ? 'You can view all data but cannot make changes' 
              : 'You have full access to add, edit, and delete transactions'}
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <label htmlFor="role-select" className="text-sm font-medium text-blue-800">
            Switch Role:
          </label>
          <select
            id="role-select"
            value={currentRole}
            onChange={(e) => setCurrentRole(e.target.value as UserRole)}
            className="px-4 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-blue-900"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default RoleSelector;