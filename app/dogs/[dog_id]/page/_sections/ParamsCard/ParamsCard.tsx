import { boldonse, raleway_regular } from "@/fonts/fonts"
import { cn } from "@/helpers"
import { Specs } from "../../_components/Specs/Specs"
import { isPuppy } from "../../helpers"
import { Dog, Puppy, Spec } from "@/types/Dogs"
import s from "./style.module.scss";
import button from "@/components/buttons/DefaultBtn/style.module.scss";
import { business } from "@/libs/business";
import {
    DOG_SPECS,
    PUPPY_SPECS,
} from "../../libs";
import Link from "next/link"
import { LinkBtn } from "@/components"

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
            <div className="flex justify-center">
                <LinkBtn
                    className={cn(
                        "bg-zinc-700! hover:bg-brand! w-full text-center",
                        raleway_regular.className
                    )}
                    href={`https://wa.me/${business.phone}`}
                    target="_blank"
                >
                    Contacter
                </LinkBtn>
            </div>
        </article>
    )
}
