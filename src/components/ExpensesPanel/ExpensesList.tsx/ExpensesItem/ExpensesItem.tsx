import { useFriends } from "../../../../contexts/FriendContext";
import type { Expense } from "../../../../types/Expense";
import { styles } from "./ExpenseItemStyles";

export const ExpensesItem = ({ expense }: { expense: Expense }) => {
  const { findFriendById } = useFriends();
  const friendsAsId = expense.splitBetweenId;
  const friends = friendsAsId.map(friend => {
    return findFriendById(friend);
  });
  const paidBy = findFriendById(expense.payerId);
  return (
    <div style={styles.contentContainer}>
      <div style={styles.amountHeader}>
        <h3 style={styles.title}>{expense.description}</h3>
        <p>{expense.amount.toFixed(2)} EUR</p>
      </div>
      <div style={styles.descriptionContainer}>
        <p>Paid by {paidBy.name}</p>
        <span aria-hidden="true">·</span>
        <p>
          Split by{" "}
          {friends
            .map(friend => {
              return friend.name;
            })
            .join(", ")}
        </p>
      </div>
    </div>
  );
};
