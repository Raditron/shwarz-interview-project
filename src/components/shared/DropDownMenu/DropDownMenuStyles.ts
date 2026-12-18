// DropDownMenuStyles.ts
import type { CSSProperties } from "react";
import { colors } from "../../../shared/colors";
import { radius } from "../../../shared/radius";

type DropDownMenuStyles = {
  select: CSSProperties;
};

export const styles: DropDownMenuStyles = {
  // Same look as InputField
  select: {
    width: "100%",
    boxSizing: "border-box",
    height: 44,
    padding: "0 10px",
    border: `1px solid ${colors.borderStrong}`,
    borderRadius: radius.control,
    background: colors.surface,
    color: colors.text,
    font: "inherit",
  },
};
