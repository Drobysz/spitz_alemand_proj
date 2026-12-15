"use client";

import { Dog, Puppy } from "@/types/Dogs"
import s from "./style.module.scss";
import { ImageSlider } from "@/components/ImageSlider/ImageSlider";
import { cn } from "@/helpers";
import { boldonse, raleway_regular } from "@/fonts/fonts";
import { useState } from "react";

export const DogCard = ({
    dog,
    dogType
}: {
    dog: Dog | Puppy;
    dogType: "dog" | "puppy";
})=> {
    const [hover, setHover] = useState(false);

    return (
        <article
            className={s.dog_card}
            onMouseEnter={()=> setHover(true)}
            onMouseLeave={()=> setHover(false)}
        >
            <ImageSlider
                goodId={dog.id}
                images={dog.images}
                isHrefActive
            />

            <div className={s.dog_card__info_container}>
                <h2 className={cn(
                    s.dog_card__name,
                    hover && "text-brand",
                    boldonse.className
                )}>
                    {dog.name}
                </h2>

                <div className={s.dog_card__specs}>
                    <span 
                        className={s.dog_card__subtitle}
                    >
                        {dog.breed}
                    </span>

                    <span 
                        className={s.dog_card__subtitle}
                    >
                        •
                    </span>

                    <span 
                        className={cn(
                            s.dog_card__subtitle,
                            raleway_regular.className
                        )}
                    >
                        {dog.birthDate}
                    </span>
                </div>
            </div>
        </article>
    )
}
