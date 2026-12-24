"use client";

import { GlidingImageBackground } from "@/components/animations/Backgrounds/GlidingImageBackground/GlidingImageBackground"
import s from "./style.module.scss";
import { cn } from "@/helpers";
import { boldonse, raleway_regular } from "@/fonts/fonts";
import Link from "next/link";
import button from "@/components/buttons/DefaultBtn/style.module.scss";
import { LinkBtn } from "@/components";

export const PuppiesLead = ()=> {
    return (
        <section className={s.puppies_section}>
            <GlidingImageBackground
                className={s.puppies_container}
                img_url="/puppy.jpg"
                scaling={false}
            >
                <div className={s.centralize}>
                    <div className={s.container}>
                        <h2 className={cn(
                            s.title,
                            boldonse.className
                        )}>
                            Et si votre plus belle rencontre était encore à venir ?
                        </h2>

                        <LinkBtn
                            className="max-[760px]:hidden"
                            href="/dogs?category=Chiots"
                            color="light"
                            size="md"
                        >
                            Voir les chiots
                        </LinkBtn>

                        <LinkBtn
                            className="min-[760px]:hidden"
                            href="/dogs?category=Chiots"
                            color="light"
                            size="sm"
                        >
                            Voir les chiots
                        </LinkBtn>
                    </div>
                </div>
            </GlidingImageBackground>

            <p className={cn(
                s.lead_paragraph,
                boldonse.className
            )}>
                Élever des Spitz poméraniens, c’est bien plus qu’une passion pour leur beauté. C’est s’intéresser à leur caractère, à leurs origines et à leur bien-être. Parce que derrière chaque petit chien se trouve une personnalité unique et une histoire qui ne demande qu’à grandir.
            </p>
        </section>
    )
}
