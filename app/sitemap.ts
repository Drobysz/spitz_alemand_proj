import { SEO } from "@/helpers/seo";
import { animals } from "@/libs/animals";

export default function sitemap() {
    return SEO.sitemap(animals);
}
