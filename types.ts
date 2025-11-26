
export enum TransactionCategory {
  FOOD_AND_DRINK = 'Food & Drink',
  SHOPPING = 'Shopping',
  TRANSPORT = 'Transport',
  BILLS_AND_UTILITIES = 'Bills & Utilities',
  ENTERTAINMENT = 'Entertainment',
  HEALTH = 'Health',
  TRAVEL = 'Travel',
  INCOME = 'Income',
  TRANSFERS = 'Transfers',
  OTHER = 'Other',
}

export interface CategorizedTransaction {
  date: string; // e.g., "2023-10-27"
  description: string;
  amount: number;
  type: 'debit' | 'credit';
  category: TransactionCategory;
}

export interface FinancialInsights {
  summary: string;
  suggestions: string[];
  positives: string[];
}
