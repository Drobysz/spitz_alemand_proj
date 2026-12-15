"use client";

import { RaisingText } from "@/components/animations/Texts/RaisingText/RaisingText";
import s from "./style.module.scss";
import { MotionValue, useTransform, motion } from "framer-motion";
import { cn } from "@/helpers";
import { boldonse, impact } from "@/fonts/fonts";
import { SplitText } from "@/components/animations/Texts/SplitText/SplitText";

export const HeroOverlays = ({
    progress
}: {
    progress: MotionValue<number>
})=> {
    const y = useTransform(
        progress,
        [0.1, 0.5],
        ["0%", "150%"]
    );

    const opacity = useTransform(
        progress,
        [0.1, 0.5],
        [1, 0]
    );

    const filter = useTransform(
        progress,
        [0, 0.3],
        ["blur(0px)", "blur(10px)"]
    );

    return (
        <div 
            className={s.overlay_section}
        >
            <div className={cn(
                s.bottom_bar,
                boldonse.className
            )}>
                <motion.div
                    className={s.bottom_bar__title_container}
                    style={{
                        y, opacity, filter
                    }}
                >
                    <RaisingText
                        as="h1"
                        className={s.bottom_bar__title}
                    >
                        Spitz poméraniens
                    </RaisingText>

                    <SplitText
                        tag="span"
                        animationType="blurred"
                        className={cn(
                            s.bottom_bar__upper_subtitle,
                            impact.className
                        )}
                    >
                        De la Fortune de Magie — Élevage de Spitz nains
                    </SplitText>
                </motion.div>
            </div>
        </div>
    )
}