import { useGetBalances } from "../../../hooks/useGetBalances";
import { findBalanceStatus } from "../../../utils/findBalanceStatus";
import { Separator } from "../../shared/Separator/Separator";
import { styles } from "./BalanceListStyles";
import { BalancesListItem } from "./BalancesListItem/BalancesListItem";

export const BalancesList = () => {
  const balances = useGetBalances();
  if (balances.length === 0) return <p>No balances to display.</p>;
  return (
    <ul role="list" style={styles.items}>
      {balances.map((balance, index) => (
        <li key={balance.friend.id} style={styles.itemContainer}>
          <BalancesListItem
            balance={balance}
            balancesStatus={findBalanceStatus(balance.value)}
          />
          {index !== balances.length - 1 && <Separator />}
        </li>
      ))}
    </ul>
  );
};
