import { SEO } from "@/helpers/seo";

export function JsonLd({ data }: { data: ReturnType<typeof SEO.graph> }) {
    return <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: SEO.serializeJsonLd(data) }} 
    />;
}
