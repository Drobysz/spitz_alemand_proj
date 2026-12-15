import { business } from "@/libs/business";

export interface PageDefinition {
    path: `/${string}`;
    label: string;
    title: string;
    description: string;
    type: "WebPage" | "CollectionPage" | "ContactPage";
    index: boolean;
}

export const pages = {
    home: {
        path: "/", label: "Accueil", type: "WebPage", index: true,
        title: "Élevage de Spitz nains près de Besançon",
        description: "Découvrez De la Fortune de Magie, élevage de Spitz poméraniens dans le Doubs, près de Besançon. Rencontrez nos chiens et nos chiots.",
    },
    dogs: {
        path: "/dogs", label: "Nos chiens", type: "CollectionPage", index: true,
        title: "Nos Spitz poméraniens et leurs chiots",
        description: "Rencontrez les mâles, les femelles et les chiots de notre élevage de Spitz nains. Consultez leurs fiches, leurs dates de naissance et leurs photos.",
    },
    contact: {
        path: "/contact", label: "Contact", type: "ContactPage", index: true,
        title: "Contacter l’élevage de Spitz nains dans le Doubs",
        description: "Vous habitez en Bourgogne-Franche-Comté ou en Suisse romande ? Contactez De la Fortune de Magie pour échanger sur l’accueil d’un Spitz nain.",
    },
    documents: {
        path: "/documents", label: "Mentions légales", type: "WebPage", index: false,
        title: "Mentions légales",
        description: "Coordonnées de l’éditeur, direction de la publication, hébergement du site et médiation de la consommation.",
    },
} as const satisfies Record<string, PageDefinition>;

export type Route = keyof typeof pages;

export const site = {
    business,
    language: "fr-FR",
    locale: "fr_FR",
    image: { url: "/puppy.jpg", alt: "Portrait d’un Spitz poméranien", width: 4928, height: 3264 },
    ids: { organization: "#organization", website: "#website", page: "#webpage", breadcrumb: "#breadcrumb", image: "#image" },
    profile: { adult: "Spitz poméranien", puppy: "Chiot Spitz nain" },
    areas: ["Besançon", "Doubs", "Bourgogne-Franche-Comté", "Jura", "Haute-Saône", "Territoire de Belfort",
        "Côte-d’Or", "Saône-et-Loire", "Haute-Marne", "Haut-Rhin", "Suisse romande"],
    get publicBuild() {
        const deployment = process.env.SITE_ENV || process.env.VERCEL_ENV;
        return process.env.NODE_ENV === "production" && deployment === "production"
            && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
    },
} as const;

// Editorial planning only. Do not output keyword tags or publish unfinished routes.
export const searchIntents = {
    primary: ["élevage de Spitz nains", "Spitz poméranien", "Loulou de Poméranie", "Spitz allemand nain"],
    transactional: ["accueillir un chiot", "disponibilité des chiots", "prix du Spitz nain", "portées"],
    local: site.areas,
    informational: ["caractère", "entretien du double pelage", "vie en appartement", "éducation", "santé"],
    trust: ["expositions canines", "pedigree", "inscription au LOF", "origines"],
} as const;

export const plannedBreedPage = {
    path: "/le-spitz-pomeranien", type: "WebPage", label: "Le Spitz poméranien", index: false,
    title: "Le Spitz poméranien, son caractère, sa santé et son entretien",
    description: "Découvrez le Spitz nain, aussi appelé Loulou de Poméranie, ses origines, son caractère et ses besoins au quotidien.",
} satisfies PageDefinition;
