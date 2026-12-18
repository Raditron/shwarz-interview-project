// SelectStyles.ts
import type { CSSProperties } from "react";
import { spacing } from "../../../shared/spacing";

type SelectStyles = {
  group: CSSProperties;
};

export const styles: SelectStyles = {
  group: {
    display: "flex",
    flexWrap: "wrap",
    gap: spacing.controlGap,
  },
};
