import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { SEO } from "@/helpers/seo";
import { animals } from "@/libs/animals";
import { PageView } from "./page/PageView";

export function generateStaticParams() {
    return animals.map(({ id }) => ({ dog_id: String(id) }));
}

type Props = PageProps<"/dogs/[dog_id]">;

async function getPet(params: Props["params"]) {
    const { dog_id } = await params;
    return animals.find(({ id }) => String(id) === dog_id) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
    return SEO.metadata(SEO.profile(await getPet(params)));
}

export default async function DogPage({ params }: Props) {
    const pet = await getPet(params);
    return (
        <main>
            <JsonLd data={SEO.graph(SEO.profile(pet))} />
            <PageView pet={pet} />
        </main>
    );
}
