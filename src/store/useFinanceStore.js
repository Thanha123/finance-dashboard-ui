import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const initialTransactions = [
  { id: '1', date: '2023-10-01', amount: 5000, category: 'Salary', type: 'income', note: 'Monthly Salary' },
  { id: '2', date: '2023-10-05', amount: 1200, category: 'Housing', type: 'expense', note: 'Rent' },
  { id: '3', date: '2023-10-08', amount: 150, category: 'Food', type: 'expense', note: 'Groceries' },
  { id: '4', date: '2023-10-12', amount: 60, category: 'Transportation', type: 'expense', note: 'Gas' },
  { id: '5', date: '2023-10-15', amount: 200, category: 'Entertainment', type: 'expense', note: 'Concert tickets' },
  { id: '6', date: '2023-10-20', amount: 1000, category: 'Freelance', type: 'income', note: 'Web Design Project' },
  { id: '7', date: '2023-10-22', amount: 300, category: 'Shopping', type: 'expense', note: 'New shoes' },
  { id: '8', date: '2023-10-28', amount: 80, category: 'Utilities', type: 'expense', note: 'Electricity Bill' },
];

export const useFinanceStore = create(
  persist(
    (set) => ({
      transactions: initialTransactions,
      role: 'ADMIN', // 'VIEWER' or 'ADMIN'
      isDarkMode: false,

      addTransaction: (transaction) => set((state) => ({
        transactions: [{ ...transaction, id: crypto.randomUUID() }, ...state.transactions]
      })),

      editTransaction: (id, updatedTx) => set((state) => ({
        transactions: state.transactions.map((tx) => (tx.id === id ? { ...tx, ...updatedTx } : tx))
      })),

      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter((tx) => tx.id !== id)
      })),

      setRole: (role) => set({ role }),
      
      toggleDarkMode: () => set((state) => {
        const newMode = !state.isDarkMode;
        if (newMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        return { isDarkMode: newMode };
      }),

      setDarkMode: (isDark) => set({ isDarkMode: isDark }),
    }),
    {
      name: 'finance-storage',
      onRehydrateStorage: () => (state) => {
        if (state && state.isDarkMode) {
          document.documentElement.classList.add('dark');
        }
      }
    }
  )
);
