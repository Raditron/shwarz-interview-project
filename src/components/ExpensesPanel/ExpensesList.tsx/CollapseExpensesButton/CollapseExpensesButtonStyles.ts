// CollapseExpensesButtonStyles.ts
import type { CSSProperties } from "react";
import { colors } from "../../../../shared/colors";
import { radius } from "../../../../shared/radius";

type CollapseExpensesButtonStyles = {
  button: CSSProperties;
};

export const styles: CollapseExpensesButtonStyles = {
  button: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 28,
    height: 28,
    // keeps the title row as tall as in the other panels
    margin: "-6px 0",
    padding: 0,
    background: colors.surface,
    border: `1px solid ${colors.border}`,
    borderRadius: radius.control,
    color: colors.textMuted,
    cursor: "pointer",
  },
};
