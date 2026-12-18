import type { FormFieldProps } from "./FormFieldProps";
import { styles } from "./FormFieldStyles";

// A label with a single control (input, dropdown) under it.
// The <label> wraps the control, so clicking the text focuses it
// and screen readers announce the text as the control's name.
export const FormField = (props: FormFieldProps) => {
  const { label, children } = props;
  return (
    <label style={styles.field}>
      <span style={styles.label}>{label}</span>
      {children}
    </label>
  );
};
