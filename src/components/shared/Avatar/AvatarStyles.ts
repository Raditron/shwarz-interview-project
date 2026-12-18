// AvatarStyles.ts
import type { CSSProperties } from "react";
import { colors } from "../../../shared/colors";
import { radius } from "../../../shared/radius";
import { fontSizes } from "../../../shared/fontSizes";
import { fontWeights } from "../../../shared/fontWeights";

type AvatarStyles = {
  avatar: CSSProperties;
};

export const styles: AvatarStyles = {
  avatar: {
    width: 36,
    height: 36,
    flex: "none",
    borderRadius: radius.circle,
    backgroundColor: colors.border,
    color: colors.text,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.avatar,
  },
};
