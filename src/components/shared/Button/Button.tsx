import type { ButtonProps } from "./ButtonProps";
import { styles } from "./ButtonStyles";

export const Button = (props: ButtonProps) => {
  const { isSolid, isPressed, title, onClick } = props;

  const variantStyle = isSolid ? styles.solid : styles.outline;

  return (
    <button
      type="button"
      aria-pressed={isPressed}
      style={{ ...styles.base, ...variantStyle }}
      onClick={onClick}
    >
      {title}
    </button>
  );
};
