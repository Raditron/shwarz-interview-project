import { useEffect, useState } from "react";
import { useFriends } from "../../contexts/FriendContext";
import { useBuildExpenseTransaction } from "../../hooks/useBuildExpenseTransaction";
import { Panel } from "../shared/Panel/Panel";
import { InputField } from "../shared/InputField/InputField";
import { DropDownMenu } from "../shared/DropDownMenu/DropDownMenu";
import { styles } from "./AddExpensePanelStyles";
import { FormField } from "./FormField/FormField";
import { styles as formFieldStyles } from "./FormField/FormFieldStyles";
import { Button } from "../shared/Button/Button";
import { Select } from "../shared/Select/Select";

export const AddExpensePanel = () => {
  const [description, setDescription] = useState<string>("");
  const [amount, setAmount] = useState<number>(0);
  const [payerId, setPayerId] = useState<string>("");
  const [splitBetweenId, setSplitBetweenId] = useState<string[]>([]);
  const { friends } = useFriends();

  useEffect(() => {
    if (!payerId) return;

    setSplitBetweenId(prev =>
      prev.includes(payerId) ? prev : [...prev, payerId],
    );
  }, [payerId]);

  const buildExpenseTransaction = useBuildExpenseTransaction();

  const transactionPayload = {
    description,
    amount,
    payerId,
    splitBetweenId,
  };

  const handleAddExpense = () => {
    buildExpenseTransaction(transactionPayload);
  };

  return (
    <Panel title={"Add an expense"} flex={1}>
      <div style={styles.parentContainer}>
        <FormField label="What was it for?">
          <InputField
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </FormField>

        <FormField label="Amount (EUR)">
          <InputField
            type="number"
            value={amount}
            onChange={e => setAmount(Number(e.target.value))}
            min={0}
          />
        </FormField>

        <FormField label="Paid by">
          <DropDownMenu
            value={payerId}
            onChange={setPayerId}
            placeholder="Select who paid"
            options={friends.map(friend => ({
              value: friend.id,
              label: friend.name,
            }))}
          />
        </FormField>

        <div style={styles.parentContainer}>
          <div style={formFieldStyles.label}>Split between</div>
          <Select
            options={friends.map(friend => ({
              value: friend.id,
              label: friend.name,
            }))}
            selected={splitBetweenId}
            onChange={setSplitBetweenId}
          />
        </div>

        <Button
          isSolid={true}
          onClick={handleAddExpense}
          title={"Add Expense"}
        />
      </div>
    </Panel>
  );
};
