// FormFieldStyles.ts
import type { CSSProperties } from "react";
import { colors } from "../../../shared/colors";
import { fontSizes } from "../../../shared/fontSizes";
import { spacing } from "../../../shared/spacing";

type FormFieldStyles = {
  field: CSSProperties;
  label: CSSProperties;
};

export const styles: FormFieldStyles = {
  field: {
    display: "flex",
    flexDirection: "column",
    gap: spacing.labelGap,
  },
  label: {
    fontSize: fontSizes.small,
    fontWeight: 600,
    color: colors.text,
  },
};
