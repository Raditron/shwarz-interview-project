// ExpenseItemStyles.ts
import type { CSSProperties } from "react";
import { colors } from "../../../../shared/colors";
import { spacing } from "../../../../shared/spacing";
import { fontWeights } from "../../../../shared/fontWeights";
import { fontSizes } from "../../../../shared/fontSizes";

type ExpenseItemStyles = {
  contentContainer: CSSProperties;
  amountHeader: CSSProperties;
  descriptionContainer: CSSProperties;
  title: CSSProperties;
};

export const styles: ExpenseItemStyles = {
  contentContainer: {
    display: "flex",
    flexDirection: "column",
  },
  amountHeader: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    fontWeight: fontWeights.semibold,
    color: colors.text,
    fontSize: fontSizes.body,
  },
  descriptionContainer: {
    fontWeight: fontWeights.regular,
    fontSize: fontSizes.small,
    display: "flex",
    flexDirection: "row",
    gap: spacing.controlGap,
  },
  title: {
    margin: 0,
    fontSize: "inherit",
    fontWeight: "inherit",
  },
};
