import type { Expense } from "../../../types/Expense";
import { ExpensesItem } from "./ExpensesItem/ExpensesItem";
import { styles } from "./ExpenseListStyles";
import { Separator } from "../../shared/Separator/Separator";

export const ExpensesList = ({ expenses }: { expenses: Expense[] }) => {
  if (expenses.length === 0) return <p>No expenses yet!</p>;
  return (
    <ul role="list" style={styles.list}>
      {expenses.map((expense, index) => (
        <li key={expense.id} style={styles.expenseContainer}>
          <ExpensesItem expense={expense} />
          {index !== expenses.length - 1 && <Separator />}
        </li>
      ))}
    </ul>
  );
};
