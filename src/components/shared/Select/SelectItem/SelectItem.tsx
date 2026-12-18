import { Button } from "../../Button/Button";
import type { SelectItemProps } from "./SelectItemProps";

export const SelectItem = ({ title, isSelected, onClick }: SelectItemProps) => (
  <Button
    title={title}
    isSolid={isSelected}
    isPressed={isSelected}
    onClick={onClick}
  />
);
