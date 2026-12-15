import { Category, SubCategory } from "@/types/Filters";
import s from "./style.module.scss";
import dogs from "@/json/dogs.json";
import { DogCard } from "./DogCard/DogCard";
import puppies from "@/json/puppies.json";
import { Dog, Puppy } from "@/types/Dogs";

export const DogGrid = ({
    category,
    subcategory,
}: {
    category: Category;
    subcategory?: SubCategory | null;
})=> {
    return (
        <section
            className={s.dog_grid}
        >
            {category === "Chiens" && (()=> {
                const chosenGenderDogs = subcategory === "Mâles"
                    ? dogs.male
                    : dogs.females;

                return chosenGenderDogs.map((dog) => (
                    <DogCard
                        key={dog.id} 
                        dog={dog as Dog}
                        dogType="dog"
                    />
                ))}
            )()}

            {category === "Chiots" && puppies.map((puppy) => (
                <DogCard
                    key={puppy.id}
                    dog={puppy as Puppy}
                    dogType="puppy"
                />
            ))}
        </section>
    )
}
