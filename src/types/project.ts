import type { LucideIcon } from "lucide-react";

export interface IProject {
    icon:LucideIcon;
    heading:string;
    description:string;
    tech: ITech[];
    tools?:string[]
}
export interface ITech {
    name:string;

}