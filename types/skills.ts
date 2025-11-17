export interface TechItem {
   name: string;
   icon?: string;
}

export type TechJson = Record<string, TechItem[]>;
