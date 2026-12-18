import type { Debt } from "../types/Debt";
import type { Expense } from "../types/Expense";
import type { Friend } from "../types/Friend";
import { amountOwed } from "./amountOwed";

export const getAllDebts = (friends: Friend[], expenses: Expense[]) => {
  const debts: Debt[] = [];

  for (const debtor of friends) {
    for (const creditor of friends) {
      const amount = amountOwed(debtor.id, creditor.id, expenses);
      if (amount > 0.005) {
        debts.push({ debtor, creditor, amount });
      }
    }
  }

  return debts;
};
