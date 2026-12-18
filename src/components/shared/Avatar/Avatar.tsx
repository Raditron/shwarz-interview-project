import type { AvatarProps } from "./AvatarProps";
import { styles } from "./AvatarStyles";

export const Avatar = (props: AvatarProps) => {
  const { letter } = props;

  return (
    <div style={styles.avatar} aria-hidden="true">
      {letter}
    </div>
  );
};
