// ExpenseListStyles.ts
import type { CSSProperties } from "react";
import { spacing } from "../../../shared/spacing";
import { listReset } from "../../../shared/listReset";

type ExpenseListStyles = {
  list: CSSProperties;
  expenseContainer: CSSProperties;
};

export const styles: ExpenseListStyles = {
  list: {
    ...listReset,
    display: "flex",
    flexDirection: "column",
    gap: spacing.itemGap,
  },
  expenseContainer: {
    display: "flex",
    flexDirection: "column",
    gap: spacing.itemGap,
  },
};
