import dogs from "@/json/dogs.json";
import puppies from "@/json/puppies.json";
import { notFound } from "next/navigation";
import { PageView } from "./page/PageView";
import { Suspense } from "react";
import { Dog, Puppy } from "@/types/Dogs";

const animals = [
    ...dogs.male,
    ...dogs.females,
    ...puppies,
] as (Dog | Puppy)[];

export function generateStaticParams() {
    return animals.map(({ id }) => ({
        dog_id: String(id),
    }));
}

type DogPageProps = {
    params: Promise<{ dog_id: string }>;
};

export default function DogPage({ params }: DogPageProps) {
    return (
        <main>
            <Suspense fallback={<p role="status">Chargement de la fiche…</p>}>
                <DogDetails params={params} />
            </Suspense>
        </main>
    );
}

async function DogDetails({ params }: DogPageProps) {
    const { dog_id } = await params;

    const pet = animals.find(
        ({ id }) => String(id) === dog_id
    );

    if (!pet) notFound();

    return <PageView pet={pet} />;
}
