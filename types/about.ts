export interface Promo {
   title: string;
}

export interface Experience {
   place: string;
   role: string;
   bullets: string[];
}

export interface Language {
   name: string;
   level: string;
}

export interface Certificate {
   title: string;
   issuer: string;
   date: string;
   verifyUrl?: string;
   file?: string;
}

export interface PortfolioData {
   promo: Promo;
   experiences: Experience[];
   languages?: Language[];
   certificates?: Certificate[];
}
