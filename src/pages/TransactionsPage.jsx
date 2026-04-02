import React, { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2, Search, ArrowUpDown } from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';
import { formatCurrency } from '../utils/formatCurrency';
import { format } from 'date-fns';
import { cn } from '../utils/cn';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { TransactionFormModal } from '../components/transactions/TransactionFormModal';

export function TransactionsPage() {
  const { transactions, role, deleteTransaction } = useFinanceStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all', 'income', 'expense'
  const [sortBy, setSortBy] = useState('date-desc'); // 'date-desc', 'date-asc', 'amount-desc', 'amount-asc'
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  const filteredAndSortedTransactions = useMemo(() => {
    let result = [...transactions];

    // Filter by type
    if (filterType !== 'all') {
      result = result.filter(tx => tx.type === filterType);
    }

    // Search
    if (searchTerm.trim() !== '') {
      const lowerQuery = searchTerm.toLowerCase();
      result = result.filter(tx => 
        tx.category.toLowerCase().includes(lowerQuery) || 
        (tx.note && tx.note.toLowerCase().includes(lowerQuery))
      );
    }

    // Sort
    result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      const amountA = Number(a.amount);
      const amountB = Number(b.amount);

      switch (sortBy) {
        case 'date-asc': return dateA - dateB;
        case 'date-desc': return dateB - dateA;
        case 'amount-asc': return amountA - amountB;
        case 'amount-desc': return amountB - amountA;
        default: return 0;
      }
    });

    return result;
  }, [transactions, filterType, searchTerm, sortBy]);

  const handleEdit = (tx) => {
    setEditingTx(tx);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingTx(null);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-light-text dark:text-finance-text">Transactions</h1>
          <p className="text-sm text-light-muted dark:text-finance-muted mt-1">Manage and view your transaction history.</p>
        </div>
        {role === 'ADMIN' && (
          <Button onClick={handleAddNew}>
            <Plus size={18} className="mr-2" />
            Add Transaction
          </Button>
        )}
      </div>

      <div className="card">
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-light-muted dark:text-finance-muted" />
            <Input 
              type="text" 
              placeholder="Search category or note..." 
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select 
            className="md:w-48"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </Select>
          <Select 
            className="md:w-48"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Amount (High to Low)</option>
            <option value="amount-asc">Amount (Low to High)</option>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-light-text dark:text-finance-text">
            <thead className="border-b border-light-border dark:border-finance-border bg-gray-50 dark:bg-finance-darker/50">
              <tr>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Category / Note</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium text-right">Amount</th>
                {role === 'ADMIN' && <th className="px-4 py-3 font-medium text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-light-border dark:divide-finance-border">
              {filteredAndSortedTransactions.length > 0 ? (
                filteredAndSortedTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-gray-50/50 dark:hover:bg-finance-dark/50 transition-colors">
                    <td className="px-4 py-4 whitespace-nowrap">
                      {format(new Date(tx.date), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-4 py-4">
                      <div className="font-medium">{tx.category}</div>
                      {tx.note && <div className="text-xs text-light-muted dark:text-finance-muted mt-0.5">{tx.note}</div>}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <Badge variant={tx.type === 'income' ? 'success' : 'default'} className={tx.type === 'expense' ? 'bg-light-bg text-light-text dark:bg-finance-dark dark:text-finance-text' : ''}>
                        {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                      </Badge>
                    </td>
                    <td className={cn(
                      "px-4 py-4 whitespace-nowrap text-right font-medium",
                      tx.type === 'income' ? "text-finance-success" : ""
                    )}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </td>
                    {role === 'ADMIN' && (
                      <td className="px-4 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-2 text-light-muted dark:text-finance-muted">
                          <button onClick={() => handleEdit(tx)} className="p-1 hover:text-finance-primary transition-colors" title="Edit">
                            <Edit2 size={16} />
                          </button>
                          <button onClick={() => handleDelete(tx.id)} className="p-1 hover:text-finance-danger transition-colors" title="Delete">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={role === 'ADMIN' ? 5 : 4} className="px-4 py-12 text-center text-light-muted dark:text-finance-muted">
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <TransactionFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        editingTransaction={editingTx}
      />
    </div>
  );
}
