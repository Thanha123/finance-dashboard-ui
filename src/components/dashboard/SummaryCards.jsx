import React from 'react';
import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react';
import { Card } from '../ui/Card';
import { formatCurrency } from '../../utils/formatCurrency';

export function SummaryCards({ summary }) {
  const { balance, income, expenses } = summary;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-6">
      <Card className="flex items-center p-6 space-x-4 bg-gradient-to-br from-finance-primary/10 to-finance-primary/5 border-finance-primary/20 dark:from-finance-primary/20 dark:to-finance-darker dark:border-finance-primary/30">
        <div className="p-3 bg-finance-primary/20 rounded-full text-finance-primary dark:bg-finance-primary/30">
          <Wallet size={24} />
        </div>
        <div>
          <p className="text-sm font-medium text-light-muted dark:text-finance-muted">Total Balance</p>
          <h3 className="text-2xl font-bold text-light-text dark:text-finance-text">{formatCurrency(balance)}</h3>
        </div>
      </Card>

      <Card className="flex items-center p-6 space-x-4">
        <div className="p-3 bg-finance-success/10 rounded-full text-finance-success dark:bg-finance-success/20">
          <ArrowUpRight size={24} />
        </div>
        <div>
          <p className="text-sm font-medium text-light-muted dark:text-finance-muted">Total Income</p>
          <h3 className="text-2xl font-bold text-light-text dark:text-finance-text">{formatCurrency(income)}</h3>
        </div>
      </Card>

      <Card className="flex items-center p-6 space-x-4">
        <div className="p-3 bg-finance-danger/10 rounded-full text-finance-danger dark:bg-finance-danger/20">
          <ArrowDownRight size={24} />
        </div>
        <div>
          <p className="text-sm font-medium text-light-muted dark:text-finance-muted">Total Expenses</p>
          <h3 className="text-2xl font-bold text-light-text dark:text-finance-text">{formatCurrency(expenses)}</h3>
        </div>
      </Card>
    </div>
  );
}
