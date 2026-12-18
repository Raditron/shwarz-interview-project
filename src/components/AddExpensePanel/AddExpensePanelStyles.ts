// HeaderStyles.ts
import type { CSSProperties } from "react";
import { spacing } from "../../shared/spacing";

type AddExpensePanelStyles = {
  parentContainer: CSSProperties;
  group: CSSProperties;
};

export const styles: AddExpensePanelStyles = {
  parentContainer: {
    display: "flex",
    flexDirection: "column",
    gap: spacing.itemGap,
  },
  group: {
    
  },
};
