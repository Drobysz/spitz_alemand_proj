import { Dog, Puppy } from "@/types/Dogs";
import s from "./style.module.scss";
import { boldonse, raleway_regular } from "@/fonts/fonts";
import { cn } from "@/helpers";
import { booleanAnswer } from "../../helpers";
import { Spec } from "@/types/Dogs";

export const Specs = ({
    pet,
    specs
}: {
    pet: Dog | Puppy
    specs: Spec[]
})=> {
    return (
        <ul 
            className={s.profile_specs_list}
        >
            {specs.map(({ key, title })=> {
                const value = pet[key as keyof (Dog | Puppy)];
                const isBoolean = typeof value === "boolean";

                if (value === null) return;

                return (
                    <li
                        key={key}
                        className={s.profile_el}
                    >
                        <span className={cn(
                            s.profile_el__spec,
                            boldonse.className
                        )}>
                            {title}
                        </span>

                        <span className={cn(
                            s.profile_el__value,
                            raleway_regular.className
                        )}>
                            {key === "sex" ? (value === "female" ? "Femelle" : "Mâle") : isBoolean ? booleanAnswer(value) : value}
                        </span>
                    </li>
                )
            })}
        </ul>
    )
}
