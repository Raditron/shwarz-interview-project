// SeparatorStyles.ts
import type { CSSProperties } from "react";
import { colors } from "../../../shared/colors";

type SeparatorStyles = {
  separator: CSSProperties;
};

export const styles: SeparatorStyles = {
  separator: {
    // A border, not a 1px-tall background: browsers snap borders to whole
    // screen pixels, so every line looks the same on scaled displays.
    height: 0,
    borderTop: `1px solid ${colors.border}`,
  },
};
