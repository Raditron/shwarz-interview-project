export interface ButtonProps {
  isSolid?: boolean;
  isPressed?: boolean; // for toggle buttons: tells screen readers if it's on
  title: string;
  onClick: () => void;
}
