import type { Metadata, MetadataRoute } from "next";
import { pages, site, type PageDefinition, type Route } from "@/libs/seo";
import type { Pet } from "@/libs/animals";

type Page = PageDefinition & { pet?: Pet };
type Image = { url: string; alt: string; width?: number; height?: number };

export class SEO {
    private static configuredOrigin() {
        const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
        if (explicit || !process.env.VERCEL_ENV) return explicit;

        // Prefer the stable production domain even when rendering a preview.
        const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || process.env.VERCEL_URL?.trim();
        return domain ? `https://${domain}` : undefined;
    }

    static origin(
        value = this.configuredOrigin(),
        required = process.env.NODE_ENV === "production" && Boolean(process.env.SITE_ENV || process.env.VERCEL_ENV),
    ) {
        const input = value?.trim();
        if (!input && !required) return "http://localhost:3000";
        const url = input && URL.canParse(input) ? new URL(input) : null;
        if (!url || url.protocol !== "https:" || url.username || url.password ||
            url.href !== url.origin + "/" || !url.hostname.includes(".") ||
            /(^|\.)localhost\.?$|^\d+\.\d+\.\d+\.\d+$|(^|\.)example\.(com|net|org)$/i.test(url.hostname)) {
            throw new Error("NEXT_PUBLIC_SITE_URL must be the public HTTPS origin without a path, query or fragment.");
        }
        return url.origin;
    }

    static canonical(path: string) {
        const clean = path.split(/[?#]/, 1)[0].replace(/[\\/]+/g, "/");
        const url = new URL("/" + clean.replace(/^\/+/, ""), this.origin());
        return url.origin + (url.pathname.replace(/\/+$/, "") || "/");
    }

    static title(value?: string) {
        const title = value?.trim() || pages.home.title;
        return title.toLowerCase().includes(site.business.name.toLowerCase())
            ? title : `${title} | ${site.business.name}`;
    }

    private static token(raw?: string) {
        const value = raw?.trim();
        return value && /^[a-z0-9_-]+$/i.test(value) && !/^(?:placeholder|undefined|null|todo|example|changeme)$/i.test(value)
            ? value : undefined;
    }

    static root(): Metadata {
        const google = this.token(process.env.GOOGLE_SITE_VERIFICATION);
        const bing = this.token(process.env.BING_SITE_VERIFICATION);
        return {
            metadataBase: new URL(this.origin()),
            title: this.title(), description: pages.home.description,
            verification: {
                google,
                other: bing ? { "msvalidate.01": bing } : undefined,
            },
        };
    }

    static profile(pet: Pet): Page {
        const puppy = "availableFrom" in pet;
        const breed = puppy ? site.profile.puppy : site.profile.adult;
        const name = pet.name.trim();
        const shortName = name.replace(/\s+de la fortune de magie$/i, "");
        const female = pet.sex === "female";
        const color = !puppy && pet.color && !pet.color.includes(".") ? ` à la robe ${pet.color}` : "";
        const birth = pet.birthDate ? `, né${female ? "e" : ""} le ${pet.birthDate.split("-").reverse().join("/")}` : "";
        return {
            path: `/dogs/${encodeURIComponent(String(pet.id))}`, label: name, pet,
            title: `${shortName} — ${breed}`,
            description: `Découvrez ${name}, ${puppy ? "chiot " : ""}Spitz poméranien ${female ? "femelle" : "mâle"}${color}${birth}. Consultez sa fiche et ses caractéristiques.`,
            type: "WebPage", index: true,
        };
    }

    static image(pet?: Pet): Image {
        const url = pet?.images.find(src => /^https:\/\/(?:www|delafortunedemagie)\.chiens-de-france\.com\//.test(src));
        if (pet && url) return { url, alt: `${pet.name}, Spitz poméranien` };
        return { ...site.image, url: this.canonical(site.image.url) };
    }

    static metadata(page: Page): Metadata {
        const title = this.title(page.title);
        const description = page.description.trim() || pages.home.description;
        const canonical = this.canonical(page.path);
        const images = [this.image(page.pet)];
        return {
            title, description, alternates: { canonical },
            robots: { index: site.publicBuild && page.index, follow: site.publicBuild },
            openGraph: {
                type: "website", locale: site.locale, siteName: site.business.name,
                title, description, url: canonical, images,
            },
            twitter: { card: "summary_large_image", title, description, images },
        };
    }

    static page(route: Route) {
        return this.metadata(pages[route]);
    }

    static graph(page: Page, collection?: readonly Pet[]) {
        const { business, ids } = site;
        const root = this.canonical("/");
        const url = this.canonical(page.path);
        const organization = { "@id": root + ids.organization };
        const website = { "@id": root + ids.website };
        const image = this.image(page.pet);
        const breadcrumb = { "@id": url + ids.breadcrumb };
        const trail = [pages.home, ...(page.pet ? [pages.dogs] : []), page];
        const main = page.pet ? {
            "@type": "Thing", "@id": url + "#pet", name: page.label, url,
            identifier: String(page.pet.id), description: page.description,
            image: page.pet.images.length ? image.url : undefined,
        } : collection ? {
            "@type": "ItemList", "@id": url + "#list",
            itemListElement: collection.map((pet, i) => ({
                "@type": "ListItem", position: i + 1, name: pet.name,
                url: this.canonical(this.profile(pet).path),
            })),
        } : organization;

        return {
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "Organization", ...organization, name: business.name, url: root,
                    description: pages.home.description, sameAs: [business.directory],
                    telephone: "+" + business.phone, email: business.email,
                    areaServed: site.areas.map(name => ({ "@type": "Place", name })),
                },
                {
                    "@type": "WebSite", ...website, name: business.name, url: root,
                    description: pages.home.description, publisher: organization, inLanguage: site.language,
                },
                {
                    "@type": page.type, "@id": url + ids.page, url, name: this.title(page.title),
                    description: page.description, isPartOf: website, inLanguage: site.language,
                    about: organization, mainEntity: main,
                    primaryImageOfPage: page.path === "/" || page.pet?.images.length ? {
                        "@type": "ImageObject", "@id": url + ids.image, contentUrl: image.url, caption: image.alt,
                    } : undefined,
                    breadcrumb: url === root ? undefined : breadcrumb,
                },
                ...(url === root ? [] : [{
                    "@type": "BreadcrumbList", ...breadcrumb,
                    itemListElement: trail.map((entry, i) => ({
                        "@type": "ListItem", position: i + 1, name: entry.label, item: this.canonical(entry.path),
                    })),
                }]),
            ],
        };
    }

    static serializeJsonLd(data: object) {
        return JSON.stringify(data).replace(/</g, "\\u003c");
    }

    static sitemap(pets: readonly Pet[]): MetadataRoute.Sitemap {
        if (!site.publicBuild) return [];
        return [...Object.values(pages), ...pets.map(pet => this.profile(pet))]
            .filter(page => page.index).map(page => ({ url: this.canonical(page.path) }));
    }

    static robots(): MetadataRoute.Robots {
        return site.publicBuild
            ? { rules: { userAgent: "*", allow: "/" }, sitemap: this.canonical("/sitemap.xml") }
            : { rules: { userAgent: "*", disallow: "/" } };
    }
}
