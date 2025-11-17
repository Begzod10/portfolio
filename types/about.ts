export interface Promo {
   title: string;
}

export interface Experience {
   place: string;
   role: string;
   bullets: string[];
}

export interface PortfolioData {
   promo: Promo;
   experiences: Experience[];
}
