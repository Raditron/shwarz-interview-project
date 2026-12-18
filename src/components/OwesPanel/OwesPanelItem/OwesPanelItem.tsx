import { useSettleExpense } from "../../../hooks/useSettleExpense";
import { Avatar } from "../../shared/Avatar/Avatar";
import { Button } from "../../shared/Button/Button";
import type { OwesPanelItemProps } from "./OwesPanelItemProps";
import { styles } from "./OwesPanelitemStyles";

export const OwesPanelItem = (props: OwesPanelItemProps) => {
  const { debt } = props;
  const { creditor, debtor, amount } = debt;
  const debtorName = debtor.name;
  const creditorName = creditor.name;
  const settleExpense = useSettleExpense();

  const debtorInitial = debtorName.charAt(0).toUpperCase();

  const handleSettleDebt = () => {
    settleExpense(debt);
  };
  return (
    <div style={styles.container}>
      <div style={styles.avatarContainer}>
        <Avatar letter={debtorInitial} />
        <div>
          <span style={styles.friend}>{debtorName}</span> owes{" "}
          <span style={styles.friend}>{creditorName}</span>
        </div>
      </div>
      <div style={styles.amountContainer}>
        <span style={styles.amount}>{amount.toFixed(2)} EUR</span>
        <Button title={"Mark as paid"} onClick={handleSettleDebt} />
      </div>
    </div>
  );
};
