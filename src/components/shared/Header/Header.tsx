// Header.tsx
import { useExpenses } from "../../../contexts/ExpenseContext";
import { styles } from "./HeaderStyles";

type HeaderProps = { groupName: string };

export const Header = ({ groupName }: HeaderProps) => {
  const { totalAmount } = useExpenses();
  return (
    <header style={styles.header}>
      <div style={styles.group}>
        <span style={styles.label}>Your group</span>
        <h1 style={styles.title}>{groupName}</h1>
      </div>
      <div style={styles.totalGroup}>
        <span style={styles.label}>Total spent</span>
        <span style={styles.total}>{totalAmount.toFixed(2)} EUR</span>
      </div>
    </header>
  );
};