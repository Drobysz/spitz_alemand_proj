"use client";

import { cn } from "@/helpers";
import s from "./style.module.scss";
import { boldonse } from "@/fonts/fonts";
import { MotionValue, motion, useTransform } from "framer-motion";

export const Title = ({
    progress
}: {
    progress: MotionValue<number>
})=> {
    const y = useTransform(
        progress,
        [0, 0.85],
        ["100%", "0%"]
    );

    return (
        <div className={s.titleWrapper}>
            <div className="overflow-hidden">
                <motion.h2 
                    className={cn(
                        s.title,
                        boldonse.className
                    )}
                    style={{ y }}
                >
                    Faites-En Le Vôtre
                </motion.h2>
            </div>
        </div>
    )
}
