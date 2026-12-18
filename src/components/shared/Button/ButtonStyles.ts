// ButtonStyles.ts
import type { CSSProperties } from "react";
import { colors } from "../../../shared/colors";
import { radius } from "../../../shared/radius";
import { fontSizes } from "../../../shared/fontSizes";

type ButtonStyles = {
  base: CSSProperties;
  solid: CSSProperties;
  outline: CSSProperties;
};

export const styles: ButtonStyles = {
  base: {
    height: 44,
    padding: "0 18px",
    borderRadius: radius.control,
    fontSize: fontSizes.body,
    fontWeight: 600,
    fontFamily: "inherit",
    cursor: "pointer",
  },

  solid: {
    border: 0,
    background: colors.primary,
    color: colors.onPrimary,
  },

  outline: {
    border: `1px solid ${colors.primary}`,
    background: colors.surface,
    color: colors.primaryText,
  },
};
