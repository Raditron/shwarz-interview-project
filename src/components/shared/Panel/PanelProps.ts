import type { ReactNode } from "react";

export interface PanelProps {
    title: string;
    children: ReactNode;
    height?: number | string;
    width?: number | string;
    flex?: number;
    action?: ReactNode; // shown at the right end of the title row
}
