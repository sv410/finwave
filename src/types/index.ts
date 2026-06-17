export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
  note?: string;
  createdAt: number;
}

export interface Summary {
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
  topCategory: string | null;
  topCategoryAmount: number;
  categoryTotals: Record<string, number>;
  incomeCount: number;
  expenseCount: number;
}
