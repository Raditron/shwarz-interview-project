import { FiChevronDown } from "react-icons/fi";
import type { CollapseExpensesButtonProps } from "./CollapseExpensesButtonProps";
import { styles } from "./CollapseExpensesButtonStyles";

export const CollapseExpensesButton = ({
  isCollapsed,
  collapseExpenses,
}: CollapseExpensesButtonProps) => {
  const label = isCollapsed ? "Show all expenses" : "Show recent expenses only";
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      style={styles.button}
      onClick={collapseExpenses}
    >
      {/* points down to show more, up to show less */}
      <FiChevronDown
        size={18}
        aria-hidden="true"
        style={{ transform: isCollapsed ? undefined : "rotate(180deg)" }}
      />
    </button>
  );
};
