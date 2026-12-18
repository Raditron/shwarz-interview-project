// BalanceListStyles.ts
import type { CSSProperties } from "react";
import { spacing } from "../../../shared/spacing";
import { listReset } from "../../../shared/listReset";

type BalanceListStyles = {
  items: CSSProperties;
  itemContainer: CSSProperties;
};

export const styles: BalanceListStyles = {
  items: {
    ...listReset,
    display: "flex",
    flexDirection: "column",
    gap: spacing.itemGap,
  },
  itemContainer: {
    display: "flex",
    flexDirection: "column",
    gap: spacing.controlGap,
  },
};
