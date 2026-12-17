import { boldonse } from "@/fonts/fonts"
import { cn } from "@/helpers"
import { Specs } from "../../_components/Specs/Specs"
import { isPuppy } from "../../helpers"
import { Dog, Puppy, Spec } from "@/types/Dogs"
import s from "./style.module.scss";
import {
    DOG_SPECS,
    PUPPY_SPECS,
} from "../../libs";
import Link from "next/link"

export const ParamsCard = ({
    pet,
}: {
    pet: Dog | Puppy,
})=> {
    const specs: Spec[] = isPuppy(pet) 
        ? PUPPY_SPECS 
        : DOG_SPECS;

    return (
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
            <Link
                className="text-center underline" 
                href={isPuppy(pet) ? "/dogs?category=Chiots" : "/dogs"}
            >
                {isPuppy(pet) ? "Voir nos chiots" : "Voir nos chiens"}
            </Link>
        </article>
    )
}
