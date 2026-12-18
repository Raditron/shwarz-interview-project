export interface SelectOption {
  value: string; // what gets saved, e.g. friend.id
  label: string; // what the person sees, e.g. friend.name
}

export interface SelectProps {
  options: SelectOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
}
