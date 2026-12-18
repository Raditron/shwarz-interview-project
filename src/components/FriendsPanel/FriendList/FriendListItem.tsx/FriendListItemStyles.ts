// FriendListItemStyles.ts
import type { CSSProperties } from "react";
import { colors } from "../../../../shared/colors";
import { spacing } from "../../../../shared/spacing";
import { fontSizes } from "../../../../shared/fontSizes";

type FriendListItemStyles = {
  container: CSSProperties;
  name: CSSProperties;
  subtext: CSSProperties;
  textContainer: CSSProperties;
};

export const styles: FriendListItemStyles = {
  container: {
    display: "flex",
    alignItems: "center",
    gap: spacing.itemGap,
    padding: `${spacing.rowPadding}px 0`,
  },

  name: {
    fontSize: fontSizes.body,
    fontWeight: 600,
    color: colors.text,
  },
  subtext: {
    fontSize: fontSizes.small,
    color: colors.textMuted,
  },
  textContainer: {
    display: "flex",
    flexDirection: "column",
    gap: spacing.textGap,
  },
};
