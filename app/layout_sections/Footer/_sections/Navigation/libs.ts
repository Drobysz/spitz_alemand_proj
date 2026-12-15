import { business } from "@/libs/business";

const footerNavigation = [
    { 
        category_title: "menu", 
        category_list: [
            { title: "page d'accueil", href: "/", blank: false },
            { title: "chiens", href: "/dogs", blank: false },
            { title: "chiots", href: "/dogs?category=Chiots", blank: false },
            { title: "contacts", href: "/contact", blank: false },
        ]
    },
    { 
        category_title: "contact", 
        category_list: [
            { title: business.email, href: `mailto:${business.email}`, blank: true },
            { title: "whatsapp", href: `https://wa.me/${business.phone}`, blank: true },
        ]
    },{ 
        category_title: "annuaire",
        category_list: [
            { title: "chiens de france", href: business.directory, blank: true },
        ]
    },
];

export default footerNavigation;
