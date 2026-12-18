// HeaderStyles.ts
import type { CSSProperties } from "react";
import { colors } from "../../../shared/colors";
import { fontSizes } from "../../../shared/fontSizes";
import { spacing } from "../../../shared/spacing";

type HeaderStyles = {
  header: CSSProperties;
  group: CSSProperties;
  totalGroup: CSSProperties;
  label: CSSProperties;
  title: CSSProperties;
  total: CSSProperties;
};

export const styles: HeaderStyles = {
  header: {
    background: colors.surface,
    borderBottom: `1px solid ${colors.border}`,
    padding: "20px 32px",
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  group: { display: "flex", flexDirection: "column", gap: spacing.textGap },
  totalGroup: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: spacing.textGap },
  label: { fontSize: fontSizes.small, fontWeight: 500, color: colors.textMuted },
  title: { margin: 0, fontSize: fontSizes.pageTitle, fontWeight: 700, color: colors.text },
  total: { fontSize: fontSizes.display, fontWeight: 700, color: colors.text, fontVariantNumeric: "tabular-nums" },
};