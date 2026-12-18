import type { Expense } from "../types/Expense";

export const countExpensesForFriend = (friendId: string, expenses: Expense[]) =>
  expenses.filter(e => !e.isSettlement && e.splitBetweenId.includes(friendId))
    .length;
