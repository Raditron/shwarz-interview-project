import { useExpenses } from "../contexts/ExpenseContext";
import { useFriends } from "../contexts/FriendContext";
import type { Balance } from "../types/Balance";

export const useGetBalances = (): Balance[] => {
  const { expenses } = useExpenses();
  const { friends } = useFriends();

  return friends.map(friend => {
    let value = 0;
    for (const expense of expenses) {
      if (expense.payerId === friend.id) value += expense.amount;
      if (expense.splitBetweenId.includes(friend.id)) {
        value -= expense.amount / expense.splitBetweenId.length;
      }
    }
    return { friend, value };
  });
};
