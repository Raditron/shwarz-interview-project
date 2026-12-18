import { useState } from "react";
import { useExpenses } from "../../contexts/ExpenseContext";
import { Panel } from "../shared/Panel/Panel";
import { styles } from "./DisplayExpensesPanelStyles";
import { CollapseExpensesButton } from "./ExpensesList.tsx/CollapseExpensesButton/CollapseExpensesButton";
import { ExpensesList } from "./ExpensesList.tsx/ExpensesList";

const COLLAPSED_COUNT = 3;

export const DisplayExpensesPanel = () => {
  const { expenses, totalAmount } = useExpenses();
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const spendingExpenses = expenses.filter(expense => !expense.isSettlement);
  const visibleExpenses = isCollapsed
    ? spendingExpenses.slice(-COLLAPSED_COUNT)
    : spendingExpenses;
  const canCollapse = spendingExpenses.length > COLLAPSED_COUNT;

  return (
    <Panel
      title={"Expenses"}
      flex={1}
      action={
        canCollapse && (
          <CollapseExpensesButton
            isCollapsed={isCollapsed}
            collapseExpenses={() => setIsCollapsed(prev => !prev)}
          />
        )
      }
    >
      <div style={styles.contentContainer}>
        <div>
          <ExpensesList expenses={visibleExpenses} />
        </div>
        <div style={styles.totalContainer}>
          <div>Total</div>
          <div>{totalAmount.toFixed(2)} EUR</div>
        </div>
      </div>
    </Panel>
  );
};
