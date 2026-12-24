import { business } from "@/libs/business";

export const MAIN_PAGES = [
    { href: "/", label: "page d'accueil" },
    { href: "/dogs", label: "chiens" },
    { href: "/dogs?category=Chiots", label: "chiots" },
];

export const OTHER_PAGES = [
    { href: "/trophies", label: "nos victoires" },
    { href: "/contact", label: "contact" },
];

export const LOWER_BAR_LINKS = [
    { href: "/documents", label: "Documents", blank: false },
    { href: `https://wa.me/${business.phone}`, label: "Whatsapp", blank: true },
    { href: "https://www.chiens-de-france.com", label: "Chiens de France", blank: true },
    { href: `mailto:${business.email}`, label: business.email, blank: true },
    { href: "https://drobysz.agency/fr", label: "Développé par Drobysz", blank: true },
];

export const ARTICLES = [
    {
        href: "https://www.animal.ch/3-raisons-dadopter-un-spitz-nain", 
        label: "3 raisons d’adopter un Spitz nain",
        img: "/spitzs/pexels-rebornfilmes-38061465.jpg",
    },
    { 
        href: "https://www.chien-chien.com/blog/interview-ava-one", 
        label: "Ava et One, l’adorable Spitz Nain",
        img: "/spitzs/pexels-gorkemography-1013671176-34531296.jpg",
    },
];
