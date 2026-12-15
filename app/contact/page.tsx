import { SEO } from "@/helpers/seo";
import { pages } from "@/libs/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactView } from "./PageView/PageView";

export const metadata = SEO.page("contact");

export default function ContactPage() {
    return (
        <main>
            <JsonLd data={SEO.graph(pages.contact)} />
            <ContactView />
        </main>
    );
}
