import type { ChangeEvent } from "react";

export interface InputFieldProps {
  value: string | number;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  isWarning?: boolean;
  type?: "text" | "search" | "number";
  min? : number;
}
