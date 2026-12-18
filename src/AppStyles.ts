// AppStyles.ts
import type { CSSProperties } from "react";
import { spacing } from "./shared/spacing";

type AppStyles = {
  leftPanel: CSSProperties;
  panelContainer: CSSProperties;
  parentContainer: CSSProperties;
  rightContainer: CSSProperties;
  lowerContainer: CSSProperties;
  displayPanel: CSSProperties;
  expenseContainer: CSSProperties;
};

export const styles: AppStyles = {
  leftPanel: {
    display: "flex",
    flex: 1,
    flexDirection: "column",
    gap: spacing.panelGap,
  },
  panelContainer: {
    display: "flex",
    flexDirection: "row",
    gap: spacing.panelGap,
    alignItems: "flex-start",
    padding: `0px ${spacing.panelPadding}px`,
  },
  parentContainer: {
    display: "flex",
    flexDirection: "column",
    gap: spacing.panelGap,
    paddingBottom: spacing.panelPadding,
  },
  rightContainer: {
    display: "flex",
    flexDirection: "column",
    flex: 2.5,
    gap: spacing.panelGap,
  },
  lowerContainer: {
    display: "flex",
    flexDirection: "row",
    gap: spacing.panelGap,
    alignItems: "flex-start",
  },
  displayPanel: {
    display: "flex",
    flex: 1,
  },
  expenseContainer: {
    display: "flex",
    flex: 1,
  }
};
