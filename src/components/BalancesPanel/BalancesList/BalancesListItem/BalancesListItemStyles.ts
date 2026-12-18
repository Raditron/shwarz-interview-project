// AppStyles.ts
import type { CSSProperties } from "react";
import { fontWeights } from "../../../../shared/fontWeights";
import { colors } from "../../../../shared/colors";
import { spacing } from "../../../../shared/spacing";

type BalancesListItemStyles = {
  bolded: CSSProperties;
  container: CSSProperties;
  avatarContainer: CSSProperties;
};

export const styles: BalancesListItemStyles = {
  bolded: {
    fontWeight: fontWeights.semibold,
    color: colors.text,
  },
  container: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: 'space-between'
},
  avatarContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.controlGap
  },
};
