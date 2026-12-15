"use client";

import type { Pet } from "@/libs/animals";
import s from "./style.module.scss";
import { ImageSlider } from "@/components/ImageSlider/ImageSlider";
import { cn } from "@/helpers";
import { boldonse, raleway_regular } from "@/fonts/fonts";
import Link from "next/link";
import { useState } from "react";

export const DogCard = ({
    dog,
}: {
    dog: Pick<Pet, "id" | "name" | "images" | "breed" | "birthDate">;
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
                goodName={dog.name}
                images={dog.images}
                isHrefActive
            />

            <div className={s.dog_card__info_container}>
                <h2 className={cn(
                    s.dog_card__name,
                    hover && "text-brand",
                    boldonse.className
                )}>
                    <Link href={`/dogs/${dog.id}`}>{dog.name}</Link>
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
