// AddFriendModalStyles.ts
import type { CSSProperties } from "react";
import { colors } from "../../../shared/colors";
import { radius } from "../../../shared/radius";
import { spacing } from "../../../shared/spacing";
import { fontSizes } from "../../../shared/fontSizes";

type AddFriendModalStyles = {
  backdrop: CSSProperties;
  modalContainer: CSSProperties;
  modalHeader: CSSProperties;
  modalTitle: CSSProperties;
  closeButton: CSSProperties;
  inputContainer: CSSProperties;
  name: CSSProperties;
  buttonContainer: CSSProperties;
  warningLabel: CSSProperties;
};

export const styles: AddFriendModalStyles = {
  modalHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.itemGap,
  },
  modalTitle: {
    margin: 0,
    fontSize: fontSizes.modalTitle,
    color: colors.text,
    paddingBottom: spacing.contentGap,
  },
  closeButton: {
    width: 44,
    height: 44,
    margin: "-8px -8px -8px 0", // pulls the 44px hit area into the padding so the X lines up with the edge
    padding: 0,
    border: 0,
    background: "transparent",
    color: colors.textSecondary,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  },
  backdrop: {
    position: "fixed",
    inset: 0,
    zIndex: 10,
    background: colors.backdrop,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  modalContainer: {
    width: "100%",
    maxWidth: 400,
    boxSizing: "border-box",
    background: colors.surface,
    borderRadius: radius.panel,
    padding: 24,
    boxShadow: "0 20px 48px rgba(17, 24, 39, 0.35)",

    display: "flex",
    flexDirection: "column",
    gap: spacing.controlGap,
  },
  inputContainer: {
    display: "flex",
    alignItems: "center",
    gap: spacing.controlGap,
  },
  name: {
    fontWeight: 600,
    color: "black",
    justifyItems: "flex-start",
    alignSelf: "flex-start",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "flex-end",
    gap: spacing.controlGap,
  },
  warningLabel: {
    color: colors.negative,
  },
};
