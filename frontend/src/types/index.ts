export type TransactionType = 'income' | 'expense';

export type TransactionCategory =
    | 'Food'
    | 'Rent'
    | 'Salary'
    | 'Entertainment'
    | 'Utilities'
    | 'Healthcare'
    | 'Transportation'
    | 'Shopping'
    | 'Savings'
    | 'Investment'
    | 'Other'
    | string; // Allow custom categories

export interface Transaction {
    id: string;
    type: TransactionType;
    amount: number;
    category: TransactionCategory;
    date: string; // ISO format
    description: string;
}

export interface TransactionSummary {
    totalIncome: number;
    totalExpenses: number;
    balance: number;
    incomeTrend: number; // Percentage change from last month
    expenseTrend: number; // Percentage change from last month
}
