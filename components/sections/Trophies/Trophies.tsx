"use client";

import s from "./style.module.scss";
import { cn } from "@/helpers";
import { TrophyList } from "./_components/TrophyList";
import { Thropy } from "@/components/animations/Thropy/Thropy";
import { boldonse, raleway_regular } from "@/fonts/fonts";
import { LinkBtn } from "@/components/buttons/LinkBtn/LinkBtn";

export const Trophies = ({
    className
}: {
    className?: string;
})=> {
    return (
        <section className={cn(
            s.trophies_section,
            className,
        )}>
            <h2 className="sr-only">Résultats en expositions canines</h2>
            <div className={s.trophies_centralized}>
                <Thropy 
                    className="max-[940px]:max-w-50"
                />
                <h2 className={cn(
                    s.title,
                    boldonse.className
                )}>
                    Nous gagnons souvent
                </h2>
                <TrophyList />
                <LinkBtn
                    className={"max-[940px]:hidden"}
                    size="lg"
                    color="dark"
                    href="/trophies"
                >
                    Voir plus
                </LinkBtn>

                <LinkBtn
                    className={"w-full min-[940px]:hidden"}
                    size="md"
                    color="dark"
                    href="/trophies"
                >
                    Voir plus
                </LinkBtn>
            </div>
        </section>
    )
}
