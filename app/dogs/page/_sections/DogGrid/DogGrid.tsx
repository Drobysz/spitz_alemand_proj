import type { Category, SubCategory } from "@/types/Filters";
import { animals } from "@/libs/animals";
import { DogCard } from "./DogCard/DogCard";
import s from "./style.module.scss";

export function DogGrid({ category, subcategory }: { category: Category; subcategory: SubCategory | null }) {
    const sex = subcategory === "Femelles" ? "female" : "male";
    const pets = animals.filter(pet => "availableFrom" in pet
        ? category === "Chiots"
        : category === "Chiens" && pet.sex === sex);

    return (
        <section className={s.dog_grid} aria-label={subcategory ?? category}>
            {pets.map(({ id, name, images, breed, birthDate }) => (
                <DogCard key={id} dog={{ id, name, images, breed, birthDate }} />
            ))}
        </section>
    );
}
