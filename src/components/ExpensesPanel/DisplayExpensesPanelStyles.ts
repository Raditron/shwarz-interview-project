// DisplayExpensesPanelStyles.ts
import type { CSSProperties } from "react";
import { colors } from "../../shared/colors";
import { spacing } from "../../shared/spacing";

type DisplayExpensesPanelStyles = {
  totalContainer: CSSProperties;
  contentContainer: CSSProperties;
};

export const styles: DisplayExpensesPanelStyles = {
  totalContainer: {
    display: "flex",
    justifyContent: "space-between",
    fontWeight: 700,
    paddingTop: 12,
    borderTop: `2px solid ${colors.border}`,
    color: colors.text,
    fontVariantNumeric: "tabular-nums",
  },
  contentContainer: {
    display: "flex",
    flexDirection: "column",
    gap: spacing.controlGap,
  },
};
