import { Transaction, Summary } from "@/types";

export function formatINR(amount: number): string {
  return "₹" + Math.abs(amount).toLocaleString("en-IN");
}

export function generateId(): string {
  return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function computeSummary(transactions: Transaction[]): Summary {
  const income = transactions.filter((t) => t.type === "income");
  const expense = transactions.filter((t) => t.type === "expense");

  const totalIncome = income.reduce((s, t) => s + t.amount, 0);
  const totalExpense = expense.reduce((s, t) => s + t.amount, 0);

  const categoryTotals: Record<string, number> = {};
  expense.forEach((t) => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });

  const sorted = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
  const topCategory = sorted[0]?.[0] ?? null;
  const topCategoryAmount = sorted[0]?.[1] ?? 0;

  return {
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense,
    topCategory,
    topCategoryAmount,
    categoryTotals,
    incomeCount: income.length,
    expenseCount: expense.length,
  };
}

export function generateInsight(
  summary: Summary,
  transactions: Transaction[]
): string {
  if (transactions.length === 0) {
    return "Add some transactions to see personalized insights about your spending patterns.";
  }

  const { totalIncome, totalExpense, categoryTotals, topCategory, topCategoryAmount } = summary;

  const ratio = totalIncome > 0 ? totalExpense / totalIncome : 0;
  const foodDining = categoryTotals["Food & Dining"] || 0;

  if (ratio > 0.8 && totalIncome > 0) {
    return `You've spent ${Math.round(ratio * 100)}% of your income this period. Consider reviewing discretionary expenses to build a stronger savings buffer.`;
  }

  if (topCategory && totalExpense > 0) {
    const pct = Math.round((topCategoryAmount / totalExpense) * 100);
    if (pct > 35) {
      return `${topCategory} dominates your spending at ${pct}% of total expenses (${formatINR(topCategoryAmount)}). Consider whether this aligns with your financial goals.`;
    }
  }

  if (totalIncome > totalExpense && totalIncome > 0) {
    const savingsRate = Math.round(((totalIncome - totalExpense) / totalIncome) * 100);
    return `You're saving ${savingsRate}% of your income this period — that's ${formatINR(totalIncome - totalExpense)}. Financial experts recommend saving at least 20%.`;
  }

  if (totalIncome > 0 && foodDining / totalIncome > 0.15) {
    return `Food & Dining is consuming ${Math.round((foodDining / totalIncome) * 100)}% of your income. The recommended budget is under 15% — try meal prepping to cut costs.`;
  }

  return "Your finances look well-balanced! Keep tracking consistently to unlock deeper insights over time.";
}

export function filterTransactions(
  transactions: Transaction[],
  filters: {
    type?: string;
    category?: string;
    dateFrom?: string;
    dateTo?: string;
  }
): Transaction[] {
  return transactions
    .filter((t) => {
      if (filters.type && t.type !== filters.type) return false;
      if (filters.category && t.category !== filters.category) return false;
      if (filters.dateFrom && t.date < filters.dateFrom) return false;
      if (filters.dateTo && t.date > filters.dateTo) return false;
      return true;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}
