// Spacing from the "Expense Sharing App – Proposed Design" canvas, in px.

export const spacing = {
  panelGap: 24, // between panels and between columns
  pagePadding: 32, // around the main content
  panelPadding: 24, // inside a panel
  contentGap: 16, // between items inside a panel
  controlGap: 8, // between side-by-side controls (input + button, modal buttons, chips)
  rowPadding: 10, // top/bottom padding of list rows (friends, balances)
  itemGap: 12, // between an avatar or icon and its text, or a title and its button
  labelGap: 6, // between a form label and its input
  textGap: 2, // between stacked text, e.g. a label and its value, a name and its subtext
} as const;
