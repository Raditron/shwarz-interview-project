import { styles } from "./AppStyles";
import { AddExpensePanel } from "./components/AddExpensePanel/AddExpensePanel";
import { BalancesPanel } from "./components/BalancesPanel/BalancesPanel";
import { DisplayExpensesPanel } from "./components/ExpensesPanel/DisplayExpensesPanel";
import FriendsPanel from "./components/FriendsPanel/FriendsPanel";
import { OwesPanel } from "./components/OwesPanel/OwesPanel";
import { Header } from "./components/shared/Header/Header";

function App() {
  return (
    <div style={styles.parentContainer}>
      <Header groupName="Lisbon trip" />
      <main style={styles.panelContainer}>
        <div style={styles.leftPanel}>
          <FriendsPanel />
        </div>
        <div style={styles.rightContainer}>
          <OwesPanel />
          <div style={styles.lowerContainer}>
            <div style={styles.displayPanel}>
              <DisplayExpensesPanel />
            </div>
            <BalancesPanel />
          </div>
        </div>
        <div style={styles.expenseContainer}>
          <AddExpensePanel />
        </div>
      </main>
    </div>
  );
}

export default App;
