import { ImageSlider } from "@/components/ImageSlider/ImageSlider";
import { Contact } from "@/components/sections/Contact/Contact";
import { Dog, Puppy } from "@/types/Dogs";
import s from "./style.module.scss";

import { ParamsCard } from "./_sections/ParamsCard/ParamsCard";

export const PageView = ({
    pet,
}: {
    pet: Dog | Puppy,
})=> {
    return (
        <div className={s.dog_page_section}>
            <div className={s.centralized_content}>
                <div className={s.dog_profile_section}>
                    <ImageSlider
                        isLarge
                        isHrefActive={false}
                        goodName={pet.name}
                        images={pet.images}
                        goodId={pet.id}
                    />

                    <ParamsCard 
                        pet={pet}
                    />
                </div>

                <Contact 
                    className="pb-3"
                />
            </div>
        </div>
    )
}
