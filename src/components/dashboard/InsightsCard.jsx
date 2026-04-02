import React from 'react';
import { Lightbulb } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../ui/Card';

export function InsightsCard({ insights }) {
  return (
    <Card className="col-span-1 lg:col-span-3 mt-6 bg-finance-primary/5 border-finance-primary/20 dark:bg-finance-primary/10 dark:border-finance-primary/20">
      <CardHeader className="mb-2">
        <CardTitle className="flex items-center text-finance-primary">
          <Lightbulb className="mr-2 h-5 w-5" />
          Financial Insights
        </CardTitle>
      </CardHeader>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-white p-4 shadow-sm border border-light-border dark:bg-finance-darker dark:border-finance-border">
          <h4 className="text-sm font-semibold text-light-text dark:text-finance-text mb-1">Top Spending</h4>
          <p className="text-sm text-light-muted dark:text-finance-muted">{insights.highestSpending}</p>
        </div>
        <div className="rounded-lg bg-white p-4 shadow-sm border border-light-border dark:bg-finance-darker dark:border-finance-border">
          <h4 className="text-sm font-semibold text-light-text dark:text-finance-text mb-1">Monthly Comparison</h4>
          <p className="text-sm text-light-muted dark:text-finance-muted">{insights.monthlyComparison}</p>
        </div>
      </div>
    </Card>
  );
}
