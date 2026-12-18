import { useExpenses } from "../contexts/ExpenseContext";
import { useFriends } from "../contexts/FriendContext";
import type { Expense } from "../types/Expense";

export const useBuildExpenseTransaction = () => {
  const { addExpense } = useExpenses();
  const { addAmountPaidByFriendId } = useFriends();

  const buildExpenseTransaction = (input: Omit<Expense, "id">) => {
    if (input.amount <= 0) throw new Error("Amount must be positive");
    if (!input.payerId) throw new Error("Select who paid");
    if (input.splitBetweenId.length === 0)
      throw new Error("Pick at least one person");

    addAmountPaidByFriendId(input.payerId, input.amount);
    addExpense({ ...input, id: crypto.randomUUID() });
  };

  return buildExpenseTransaction;
};
