import type { DropDownMenuProps } from "./DropDownMenuProps";
import { styles } from "./DropDownMenuStyles";

export const DropDownMenu = (props: DropDownMenuProps) => {
  const { value, onChange, options, placeholder } = props;
  return (
    <select
      aria-label={placeholder}
      style={styles.select}
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map(option => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};
