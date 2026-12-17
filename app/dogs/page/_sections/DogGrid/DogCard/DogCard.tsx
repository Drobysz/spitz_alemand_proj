import type { Pet } from "@/libs/animals";
import s from "./style.module.scss";
import { ImageSlider } from "@/components/ImageSlider/ImageSlider";
import { cn } from "@/helpers";
import { boldonse, raleway_regular } from "@/fonts/fonts";
import Link from "next/link";

export const DogCard = ({
    dog,
}: {
    dog: Pick<Pet, "id" | "name" | "images" | "breed" | "birthDate">;
})=> {

    return (
        <article
            className={s.dog_card}
        >
            <div className={s.image_slider_frame_animation}>
                <ImageSlider
                    goodId={dog.id}
                    goodName={dog.name}
                    images={dog.images}
                    className={s.image_slider_animation}
                    isHrefActive
                />
            </div>

            <div className={s.dog_card__info_container}>
                <h2 className={cn(
                    s.dog_card__name,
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
