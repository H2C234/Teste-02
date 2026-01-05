
export interface ServiceTable {
  [category: string]: {
    [subCategory: string]: number;
  };
}

export interface BudgetItem {
  id: string;
  category: string;
  service: string;
  parameter: number;
  repetitions: number;
  unitPrice: number;
  subtotal: number;
  expenses: number;
  bdi: number;
  total: number;
}

export interface CalculationResult {
  subtotal: number;
  totalWithExpenses: number;
  totalWithBDI: number;
}
