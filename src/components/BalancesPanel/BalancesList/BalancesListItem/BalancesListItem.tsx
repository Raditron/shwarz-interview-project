import { Avatar } from "../../../shared/Avatar/Avatar";
import {
  statusColors,
  statusLabels,
  type BalancesListItemProps,
} from "./BalancesListItemProps";
import { styles } from "./BalancesListItemStyles";

export const BalancesListItem = (props: BalancesListItemProps) => {
  const { balance, balancesStatus } = props;
  const friendLetter = balance.friend.name.slice(0, 1);
  const balanceColor = statusColors[balancesStatus];
  return (
    <div style={styles.container}>
      <div style={styles.avatarContainer}>
        <Avatar letter={friendLetter} />
        <span style={styles.bolded}>{balance.friend.name}</span>
      </div>
      {statusLabels[balancesStatus]}
      <span style={{ color: balanceColor }}>
        {Math.abs(Number(balance.value)).toFixed(2)} EUR
      </span>
    </div>
  );
};
