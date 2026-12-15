import { SEO } from "@/helpers/seo";
import { pages } from "@/libs/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { HomeView } from "./page/PageView";

export const metadata = SEO.page("home");

export default function HomePage() {
    return (
        <main>
            <JsonLd data={SEO.graph(pages.home)} />
            <HomeView />
        </main>
    );
}
