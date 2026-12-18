// AppStyles.ts
import type { CSSProperties } from "react";
import { fontWeights } from "../../shared/fontWeights";
import { colors } from "../../shared/colors";
import { spacing } from "../../shared/spacing";
import { listReset } from "../../shared/listReset";

type OwesPanelStyles = {
  itemContainer: CSSProperties;
  expenseSpan: CSSProperties;
};

export const styles: OwesPanelStyles = {
  itemContainer: {
    ...listReset,
    display: "flex",
    flexDirection: "column",
    gap: spacing.itemGap,
  },

  expenseSpan: { color: colors.text, fontWeight: fontWeights.semibold },
};
