export type DropDownOption = {
  value: string; // what gets saved, e.g. friend.id
  label: string; // what the person sees, e.g. friend.name
};

export interface DropDownMenuProps {
  value: string;
  onChange: (value: string) => void;
  options: DropDownOption[];
  placeholder?: string;
}
