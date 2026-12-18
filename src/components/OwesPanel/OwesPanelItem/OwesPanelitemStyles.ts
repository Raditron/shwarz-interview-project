// AppStyles.ts
import type { CSSProperties } from "react";
import { fontWeights } from "../../../shared/fontWeights";
import { colors } from "../../../shared/colors";
import { spacing } from "../../../shared/spacing";
import { radius } from "../../../shared/radius";

type OwesPanelItemStyles = {
  friend: CSSProperties;
  container: CSSProperties;
  avatarContainer: CSSProperties;
  amount: CSSProperties;
  amountContainer: CSSProperties;
};

export const styles: OwesPanelItemStyles = {
  friend: {
    fontWeight: fontWeights.bold,
    color: colors.text,
  },
  container: {
    display: "flex",
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: colors.surfaceMuted,
    padding: `${spacing.rowPadding}px ${spacing.rowPadding}px ${spacing.rowPadding}px`,
    borderRadius: radius.row,
  },
  avatarContainer: {
    display: "flex",
    alignContent: "center",
    alignSelf: "center",
    alignItems: "center",
    gap: spacing.itemGap,
  },
  amount: {
    fontWeight: fontWeights.bold,
    color: colors.text,
    alignContent: "center",
    alignSelf: "center",
    alignItems: "center",
  },
  amountContainer: {
    display:'flex', 
    flexDirection: 'row', 
    gap: spacing.itemGap,
  },
};
