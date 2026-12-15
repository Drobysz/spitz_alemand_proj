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
            { title: "ferapontova@gmail.com", href: "mailto:example@mail.com", blank: true },
            { title: "whatsapp", href: "https://wa.me/33641005330", blank: true },
        ]
    },{ 
        category_title: "réseaux sociaux", 
        category_list: [
            { title: "instagram", href: "#", blank: true },
            { title: "facebook", href: "#", blank: true },
            { title: "chiens de france", href: "https://www.chiens-de-france.com/", blank: true },
        ]
    },
];

export default footerNavigation;
