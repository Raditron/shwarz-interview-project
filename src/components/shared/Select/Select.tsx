import { SelectItem } from "./SelectItem/SelectItem";
import type { SelectProps } from "./SelectProps";
import { styles } from "./SelectStyles";

export const Select = ({ options, selected, onChange }: SelectProps) => {
  const toggle = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter(v => v !== value)); // remove it
    } else {
      onChange([...selected, value]); // add it
    }
  };

  return (
    <div style={styles.group}>
      {options.map(option => (
        <SelectItem
          key={option.value}
          title={option.label}
          isSelected={selected.includes(option.value)}
          onClick={() => toggle(option.value)}
        />
      ))}
    </div>
  );
};
