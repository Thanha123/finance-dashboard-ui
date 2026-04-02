import { format, subMonths, isSameMonth } from 'date-fns';

export function calculateSummary(transactions) {
  let income = 0;
  let expenses = 0;

  transactions.forEach((tx) => {
    if (tx.type === 'income') {
      income += Number(tx.amount);
    } else {
      expenses += Number(tx.amount);
    }
  });

  return {
    income,
    expenses,
    balance: income - expenses,
  };
}

export function getCategoryBreakdown(transactions) {
  const expenseTransactions = transactions.filter((tx) => tx.type === 'expense');
  const categories = {};

  expenseTransactions.forEach((tx) => {
    if (!categories[tx.category]) {
      categories[tx.category] = 0;
    }
    categories[tx.category] += Number(tx.amount);
  });

  return Object.keys(categories)
    .map((name) => ({
      name,
      value: categories[name],
    }))
    .sort((a, b) => b.value - a.value);
}

export function getBalanceTrend(transactions) {
  // Aggregate by date
  // Assuming transactions is sorted or we sort them by date ascending
  const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  let currentBalance = 0;
  const trendMap = {};

  sorted.forEach((tx) => {
    const formattedDate = format(new Date(tx.date), 'MMM dd');
    if (tx.type === 'income') {
      currentBalance += Number(tx.amount);
    } else {
      currentBalance -= Number(tx.amount);
    }
    trendMap[formattedDate] = currentBalance;
  });

  return Object.keys(trendMap).map((date) => ({
    date,
    balance: trendMap[date],
  }));
}

export function generateInsights(transactions) {
  const now = new Date();
  
  const thisMonthTxs = transactions.filter(tx => isSameMonth(new Date(tx.date), now));
  const lastMonthTxs = transactions.filter(tx => isSameMonth(new Date(tx.date), subMonths(now, 1)));

  const thisMonthSummary = calculateSummary(thisMonthTxs);
  const lastMonthSummary = calculateSummary(lastMonthTxs);

  const categories = getCategoryBreakdown(thisMonthTxs);
  const highestCategory = categories.length > 0 ? categories[0] : null;

  return {
    highestSpending: highestCategory 
      ? `You spent the most on ${highestCategory.name} this month ($${highestCategory.value}).`
      : 'No spending data for this month yet.',
    monthlyComparison: lastMonthSummary.expenses > 0
      ? `Your expenses are ${thisMonthSummary.expenses > lastMonthSummary.expenses ? 'up' : 'down'} compared to last month.`
      : 'Keep tracking to see month-over-month comparisons.',
  };
}
