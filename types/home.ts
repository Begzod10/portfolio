export interface Promo {
   title: string;
   desc: string;
}

export interface About {
   desc: string;
}

export interface ContactLinks {
   github?: string;
   telegram?: string;
   instagram?: string;
   [key: string]: string | undefined; // allows adding extra links if needed
}

export interface Contact {
   title: string;
   desc: string;
   resume: string;
   links: ContactLinks;
}

export interface PortfolioData {
   promo: Promo;
   about: About;
   contact: Contact;
}
