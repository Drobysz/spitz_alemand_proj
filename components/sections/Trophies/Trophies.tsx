import Image from "next/image";
import s from "./style.module.scss";
import { cn } from "@/helpers";
import { boldonse, raleway_regular } from "@/fonts/fonts";
import { CircleStar } from "lucide-react";

const TROPHIES = [
    { dog: "Mirco", competition: "Jeune Champion de France", subtitle: "novembre de 2018" },
    { dog: "Tommy De La Fortune De Magie", competition: "C.A.C.S. — BOS", subtitle: "Mulhouse" },
    { dog: "V-turbo De La Fortune De Magie", competition: "Meilleur Baby", subtitle: "Mulhouse" },
];

export const Trophies = ({
    className
}: {
    className?: string;
})=> {
    const trophiesLen = TROPHIES.length;

    return (
        <section className={cn(
            s.trophies_section,
            className,
        )}>
            <div className={s.trophies_centralized}>
                <Image
                    src="/pink_trophy.png"
                    width={300}
                    height={600}
                    alt="pink trophy"
                />

                <ul className={s.trophies_list}>
                    {TROPHIES.map(({ dog, competition, subtitle }, idx)=>
                        <li
                            key={competition}
                            className={cn(
                                s.trophy_container,
                                (trophiesLen - 1 > idx) && "border-r-2 border-r-zinc-400"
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
            </div>
        </section>
    )
}
