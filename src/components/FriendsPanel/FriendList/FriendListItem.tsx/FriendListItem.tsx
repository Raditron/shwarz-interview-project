import { useFriends } from "../../../../contexts/FriendContext";
import { useExpenses } from "../../../../contexts/ExpenseContext";
import { countExpensesForFriend } from "../../../../utils/countExpensesForFriend";
import { Separator } from "../../../shared/Separator/Separator";
import { Avatar } from "../../../shared/Avatar/Avatar";
import type { FriendListItemProps } from "./FriendListItemProps";
import { styles } from "./FriendListItemStyles";

export const FriendListItem = (props: FriendListItemProps) => {
  const { friend, isLast } = props;
  const { findFriendTotalById } = useFriends();
  const { expenses } = useExpenses();
  const friendTotal = findFriendTotalById(friend.id);
  const expenseCount = countExpensesForFriend(friend.id, expenses);
  const friendLetter = friend.name.charAt(0).toUpperCase();

  return (
    <li>
      <div style={styles.container}>
        <Avatar letter={friendLetter} />
        <div style={styles.textContainer}>
          <span style={styles.name}>{friend.name}</span>
          <p style={styles.subtext}>
            Paid {friendTotal.toFixed(2)} EUR · in {expenseCount}{" "}
            {expenseCount === 1 ? "expense" : "expenses"}
          </p>
        </div>
      </div>
      {!isLast && <Separator />}
    </li>
  );
};
