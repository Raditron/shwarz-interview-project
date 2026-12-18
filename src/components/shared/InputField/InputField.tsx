import type { InputFieldProps } from "./InputFieldProps";
import { styles } from "./InputFieldStyles";

export const InputField = (props: InputFieldProps) => {
  const { value, onChange, placeholder, isWarning, type = "text", min } = props;
  return (
    <input
      type={type}
      aria-label={placeholder}
      aria-invalid={isWarning}
      style={{ ...styles.input, ...(isWarning ? styles.warning : {}) }}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      min={min}
    />
  );
};
