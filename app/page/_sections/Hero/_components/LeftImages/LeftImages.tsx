"use client";

import { MotionValue, motion, useTransform } from "framer-motion"
import s from "./style.module.scss";

export const LeftImages = ({
    progress
}: {
    progress: MotionValue<number>
})=> {
    const leftXOne = useTransform(
        progress, [0.1, 0.85], ["-500%", "-123%"]
    );

    const leftXTwo = useTransform(
        progress, [0.1, 0.85], ["-350%", "-123%"]
    );

    const topY = useTransform(
        progress, [0.1, 0.85], ["-58%", "0%"]
    );

    const bottomY = useTransform(
        progress, [0.1, 0.85], ["180%", "0%"]
    );

    return (
        <div
            className={s.left_images_container}
        >
            <motion.img
                src="/spitzs/alexander-vilinskyy-eIXxy766rtw-unsplash.jpg"
                className="h-50 object-cover rounded-2xl"
                style={{ x: leftXOne, y: topY }}
                alt=""
            />

            <motion.img
                src="/spitzs/dmitrii-shirnin-GXNxf2jw_Rg-unsplash.jpg"
                className="h-40 object-cover rounded-2xl"
                style={{ x: leftXTwo, y: bottomY }}
                alt=""
            />
        </div>
    )
}
