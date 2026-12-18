import type { Expense } from "../types/Expense";

export const amountOwed = (
  debtorId: string,
  creditorId: string,
  expenses: Expense[],
) => {
  let total = 0;

  for (const e of expenses) {
    const share = e.amount / e.splitBetweenId.length;

    if (e.payerId === creditorId && e.splitBetweenId.includes(debtorId)) {
      total += share;
    }
    if (e.payerId === debtorId && e.splitBetweenId.includes(creditorId)) {
      total -= share;
    }
  }

  return total;
};
