import { Panel } from "../shared/Panel/Panel";
import { BalancesList } from "./BalancesList/BalancesList";

export const BalancesPanel = () => {
  return (
    <Panel title={"Balances"} flex={1}>
      <div>
        <BalancesList />
      </div>
    </Panel>
  );
};
