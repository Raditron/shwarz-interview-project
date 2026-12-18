export type Expense = {
  id: string;
  description: string;
  amount: number;
  payerId: string;
  splitBetweenId: string[];
  isSettlement?: boolean;
};
