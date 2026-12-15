import { SEO } from "@/helpers/seo";
import { pages } from "@/libs/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { boldonse, raleway_regular } from "@/fonts/fonts";
import { cn } from "@/helpers";
import { sections } from "./libs";
import styles from "./style.module.scss";

export const metadata = SEO.page("documents");

export default function DocumentPage() {
    return (
        <main className={cn(raleway_regular.className, styles.page)}>
            <JsonLd data={SEO.graph(pages.documents)} />
            <h1 className={cn(boldonse.className, styles.title)}>
                Mentions légales<span className={styles.title_dot}>.</span>
            </h1>
            <article className={styles.article}>
                {sections.map(({ title, content }, index) => (
                    <section key={title} className={styles.section}>
                        <h2 className={cn(boldonse.className, styles.section_title)}>
                            <span aria-hidden="true" className={styles.section_number}>0{index + 1}</span>
                            {title}
                        </h2>
                        {content}
                    </section>
                ))}
            </article>
        </main>
    );
}
