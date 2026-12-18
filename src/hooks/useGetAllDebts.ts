import { useExpenses } from "../contexts/ExpenseContext";
import { useFriends } from "../contexts/FriendContext";
import { getAllDebts } from "../utils/getAllDebts";

export const useGetAllDebts = () => {
  const { friends } = useFriends();
  const { expenses } = useExpenses();

  return getAllDebts(friends, expenses);
};
