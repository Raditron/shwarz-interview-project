// InputFieldStyles.ts
import type { CSSProperties } from "react";
import { colors } from "../../../shared/colors";
import { radius } from "../../../shared/radius";

type InputFieldStyles = {
  input: CSSProperties;
  warning: CSSProperties;
};

export const styles: InputFieldStyles = {
  input: {
    width: "100%",
    boxSizing: "border-box",
    height: 44,
    padding: "0 12px",
    border: `1px solid ${colors.borderStrong}`,
    borderRadius: radius.control,
    background: colors.surface,
    color: colors.text,
    font: "inherit",
  },
  // isWarning = true: red border
  warning: {
    border: `1px solid ${colors.negative}`,
  },
};
