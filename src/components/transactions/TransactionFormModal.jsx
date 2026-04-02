import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useFinanceStore } from '../../store/useFinanceStore';
import { format } from 'date-fns';

export function TransactionFormModal({ isOpen, onClose, editingTransaction = null }) {
  const { addTransaction, editTransaction } = useFinanceStore();

  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState('expense');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (editingTransaction && isOpen) {
      setDate(editingTransaction.date);
      setAmount(String(editingTransaction.amount));
      setCategory(editingTransaction.category);
      setType(editingTransaction.type);
      setNote(editingTransaction.note || '');
    } else if (isOpen && !editingTransaction) {
      setDate(format(new Date(), 'yyyy-MM-dd'));
      setAmount('');
      setCategory('');
      setType('expense');
      setNote('');
    }
  }, [editingTransaction, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !amount || !category) return;

    const payload = {
      date,
      amount: Number(amount),
      category,
      type,
      note,
    };

    if (editingTransaction) {
      editTransaction(editingTransaction.id, payload);
    } else {
      addTransaction(payload);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingTransaction ? 'Edit Transaction' : 'Add New Transaction'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-finance-text mb-1">Type</label>
          <Select value={type} onChange={(e) => setType(e.target.value)} required>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-finance-text mb-1">Date</label>
          <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-finance-text mb-1">Amount ($)</label>
          <Input 
            type="number" 
            step="0.01" 
            min="0" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
            placeholder="0.00" 
            required 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-finance-text mb-1">Category</label>
          <Input 
            type="text" 
            value={category} 
            onChange={(e) => setCategory(e.target.value)} 
            placeholder="e.g. Groceries, Salary, Rent" 
            required 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-finance-text mb-1">Note (Optional)</label>
          <Input 
            type="text" 
            value={note} 
            onChange={(e) => setNote(e.target.value)} 
            placeholder="Additional details..." 
          />
        </div>
        <div className="pt-4 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            {editingTransaction ? 'Save Changes' : 'Add Transaction'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
