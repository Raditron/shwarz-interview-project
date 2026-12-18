// FriendsPanelStyles.ts
import type { CSSProperties } from "react";
import { spacing } from "../../shared/spacing";

type FriendsPanelStyles = {
  searchHeader: CSSProperties;
  separator: CSSProperties;
};

export const styles: FriendsPanelStyles = {
  searchHeader: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.controlGap,
  },
  separator: {
    paddingTop: spacing.contentGap,
    paddingBottom: spacing.rowPadding,
  },
};
