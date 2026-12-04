export type ProjectTag =
   | "Python"
   | "TypeScript"
   | "React"
   | "Next.js"
   | "Django"
   | "PostgreSQL"
   | "Tailwind"
   | "Docker"
   | "CI/CD"
   | string;

export interface ProjectImage {
   src: string;
   alt: string;
   /** Optional intrinsic size for better layout hints */
   w?: number;
   h?: number;
}

export type ProjectLinks = Record<string, string>;

export interface ProjectTech {
   backend?: string[];
   frontend?: string[];
   infra?: string[];
   other?: string[];
}

export interface ProjectMeta {
   role?: string;
   year?: number | string;
   client?: string;
   location?: string;
}

export interface Project {
   id: string;
   title: string;
   description: string;
   /** Optional: cards show a text placeholder when missing */
   mainImage?: string;
   images: ProjectImage[];
   tags?: ProjectTag[];
   bullets?: string[];
   links?: ProjectLinks;
   tech?: ProjectTech;
   meta?: ProjectMeta;
}
