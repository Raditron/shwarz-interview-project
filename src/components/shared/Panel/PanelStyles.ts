import type { CSSProperties } from "react";
import { colors } from "../../../shared/colors";
import { fontSizes } from "../../../shared/fontSizes";

type PanelStyles = {
  panel: CSSProperties;
  header: CSSProperties;
  title: CSSProperties;
};

export const styles: PanelStyles = {
  panel: {
    background: colors.surface,
    border: `1px solid ${colors.border}`,
    borderRadius: 12,
    padding: 24,
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    margin: 0,
    fontSize: fontSizes.panelTitle,
    fontWeight: 600,
    color: colors.text,
  },
};
