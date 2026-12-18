import { useGetAllDebts } from "../../hooks/useGetAllDebts";
import { Panel } from "../shared/Panel/Panel";
import { styles } from "./OwesPanelStyles";
import { OwesPanelItem } from "./OwesPanelItem/OwesPanelItem";

export const OwesPanel = () => {
  const debts = useGetAllDebts();

  return (
    <Panel title={"Who owes whom?"}>
      {debts != null && debts.length > 0 ? (
        <ul role="list" style={styles.itemContainer}>
          {debts.map(debt => (
            <li key={`${debt.debtor.id}-${debt.creditor.id}`}>
              <OwesPanelItem debt={debt} />
            </li>
          ))}
        </ul>
      ) : (
        <div>
          <p>Relax. Nobody owes anything.</p>
          <p>
            To get started,{" "}
            <span style={styles.expenseSpan}>Add an expense.</span>
          </p>
        </div>
      )}
    </Panel>
  );
};
