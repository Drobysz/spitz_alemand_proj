import { boldonse, raleway_regular } from "@/fonts/fonts";
import { cn } from "@/helpers";
import { CircleStar } from "lucide-react";
import s from "./style.module.scss";

const TROPHIES = [
    { dog: "Mirco", competition: "Jeune Champion de France", subtitle: "novembre 2018" },
    { id: 1387246, dog: "Tommy De La Fortune De Magie", competition: "C.A.C.S. — BOS", subtitle: "Mulhouse" },
    { id: 1424572, dog: "V-turbo De La Fortune De Magie", competition: "Meilleur Baby", subtitle: "Mulhouse" },
];

export const TrophyList = ()=> {
    return (
        <ul className={s.trophies_list}>
            {TROPHIES.map(({ id, dog, competition, subtitle })=>
                <li
                    key={competition}
                    className={cn(
                        s.trophy_container,
                    )}
                >
                    <div className="w-8 h-8">
                        <CircleStar
                            className="text-brand w-8 h-8"
                        />
                    </div>

                    <div className={s.trophy_container__trophy_info}>
                        <span className={cn(
                            s.trophy_container__dog,
                            boldonse.className
                        )}>
                            {dog}
                        </span>
                        <span className={cn(
                            s.trophy_container__competition,
                            raleway_regular.className
                        )}>
                            {competition}
                        </span>
                        <span className={cn(
                            s.trophy_container__subtitle
                        )}>
                            {subtitle}
                        </span>
                    </div>
                </li>
            )}
        </ul>
    )
}