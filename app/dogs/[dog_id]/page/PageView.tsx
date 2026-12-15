import { ImageSlider } from "@/components/ImageSlider/ImageSlider";
import { Contact } from "@/components/sections/Contact/Contact";
import { Dog, Puppy } from "@/types/Dogs";
import s from "./style.module.scss";
import {
    DOG_SPECS,
    PUPPY_SPECS,
} from "./libs";
import { cn } from "@/helpers";
import { boldonse } from "@/fonts/fonts";
import { isPuppy } from "./helpers";
import { Specs } from "./_components/Specs/Specs";
import { Spec } from "@/types/Dogs";

export const PageView = ({
    pet,
}: {
    pet: Dog | Puppy,
})=> {
    const specs: Spec[] = isPuppy(pet) 
        ? PUPPY_SPECS 
        : DOG_SPECS;

    return (
        <div className={s.dog_page_section}>
            <div className={s.centralized_content}>
                <div className={s.dog_profile_section}>
                    <ImageSlider
                        isLarge
                        images={pet.images}
                        goodId={pet.id}
                    />

                    <article 
                        className={s.profile_card}
                    >
                        <h1 className={cn(
                            s.title,
                            boldonse.className
                        )}>
                            {pet.name}
                        </h1>

                        <Specs 
                            specs={specs}
                            pet={pet}
                        />
                    </article>
                </div>

                <Contact 
                    className="pb-3"
                />
            </div>
        </div>
    )
}
