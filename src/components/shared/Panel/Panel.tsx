import { useId } from "react";
import type { PanelProps } from "./PanelProps";
import { styles } from "./PanelStyles";
import { Separator } from "../Separator/Separator";

export const Panel = (props: PanelProps) => {
  const { title, children, height, width, flex, action } = props;
  const titleId = useId();
  return (
    <section
      aria-labelledby={titleId}
      style={{ ...styles.panel, height, width, flex }}
    >
      <header style={styles.header}>
        <h2 id={titleId} style={styles.title}>
          {title}
        </h2>
        {action}
      </header>
      <Separator />
      {children}
    </section>
  );
};
