"use client";

import { boldonse, raleway_regular } from "@/fonts/fonts"
import { cn } from "@/helpers"
import s from "./style.module.scss";
import { motion } from "framer-motion";
import { RaisingText } from "@/components/animations/Texts/RaisingText/RaisingText";
import { useState } from "react";

export const BrandIndentity = ()=> {
    const [animate, setAnimate] = useState(false);

    return (
        <section className={s.brand_sect}>
            <motion.div
                onViewportEnter={() => setAnimate(true)}
                viewport={{
                    once: true,
                    amount: 0.3,
                }}
                className={cn(
                    s.brand_title_bar,
                    animate ? "justify-between" : "justify-start",
                )}
            >
                <RaisingText 
                    className={cn(
                        boldonse.className,
                        "text-brand",
                        s.brand_title
                    )}
                    as="h2"
                >
                    De La Fortune De Magie
                </RaisingText>

                <motion.h2 
                    className={cn(
                        boldonse.className,
                        "text-brand italic max-[950px]:hidden",
                        s.brand_title, s.italic
                    )}
                    layout="position"
                    transition={{
                        layout: {
                            delay: 0.6,
                            duration: 3,
                            ease: [0.16, 1, 0.3, 1]
                        }
                    }}
                >
                    Spitz poméraniens
                </motion.h2>
            </motion.div>

            <RaisingText 
                className={cn(
                    s.subtitle,
                    raleway_regular.className
                )}
                as="p"
            >
                Élevage de Spitz nains dans le Doubs, près de Besançon
            </RaisingText>
        </section>
    )
}