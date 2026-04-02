import React, { useMemo } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { SummaryCards } from '../components/dashboard/SummaryCards';
import { BalanceChart } from '../components/dashboard/BalanceChart';
import { CategoryChart } from '../components/dashboard/CategoryChart';
import { InsightsCard } from '../components/dashboard/InsightsCard';
import { calculateSummary, getBalanceTrend, getCategoryBreakdown, generateInsights } from '../utils/calculateInsights';

export function DashboardPage() {
  const transactions = useFinanceStore((state) => state.transactions);

  const summary = useMemo(() => calculateSummary(transactions), [transactions]);
  const balanceTrend = useMemo(() => getBalanceTrend(transactions), [transactions]);
  const categoryBreakdown = useMemo(() => getCategoryBreakdown(transactions), [transactions]);
  const insights = useMemo(() => generateInsights(transactions), [transactions]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-light-text dark:text-finance-text">Dashboard Overview</h1>
        <p className="text-sm text-light-muted dark:text-finance-muted mt-1">Here's your financial summary at a glance.</p>
      </div>

      <SummaryCards summary={summary} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <BalanceChart data={balanceTrend} />
        <CategoryChart data={categoryBreakdown} />
      </div>

      <InsightsCard insights={insights} />
    </div>
  );
}
