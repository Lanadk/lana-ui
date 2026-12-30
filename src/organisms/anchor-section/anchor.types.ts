import { LucideIcon } from "lucide-react";
import {IconType} from "react-icons";
export interface AnchorSection {
    id: string;
    label: string;
    icon: LucideIcon | IconType;
    /** Sub-entries of the nav, in page order. */
    children?: { id: string; label: string }[];
}
