import { useExpenses } from "../contexts/ExpenseContext"
import type { Debt } from "../types/Debt"
import type { Expense } from "../types/Expense";

export const useSettleExpense = () => {
  const { addExpense } = useExpenses();

  const settleExpense = (debt: Debt) => {
    const settledDebt: Expense = {
      id: crypto.randomUUID(),
      description: "Settlement",
      amount: debt.amount,
      payerId: debt.debtor.id,
      splitBetweenId: [debt.creditor.id],
      isSettlement: true,
    };

    addExpense(settledDebt);
  };

  return settleExpense;
};