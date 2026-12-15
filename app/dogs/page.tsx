import { Suspense } from "react";
import { SEO } from "@/helpers/seo";
import { pages } from "@/libs/seo";
import { animals } from "@/libs/animals";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageView } from "./page/PageView";

export const metadata = SEO.page("dogs");

export default function DogsPage({ searchParams }: PageProps<"/dogs">) {
    return (
        <main>
            <JsonLd data={SEO.graph(pages.dogs, animals)} />
            <h1 className="sr-only">Nos Spitz poméraniens et leurs chiots</h1>
            <Suspense fallback={<p className="min-h-[80dvh] pt-5 text-center" role="status">Chargement des fiches…</p>}>
                <PageView searchParams={searchParams} />
            </Suspense>
        </main>
    );
}
