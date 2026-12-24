"use client";

import { MotionValue, motion, useTransform } from "framer-motion"
import Image from "next/image";
import s from "./style.module.scss";

const MotionImage = motion.create(Image);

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
            <MotionImage
                src="/spitzs/alexander-vilinskyy-eIXxy766rtw-unsplash.jpg"
                alt=""
                width={3468}
                height={5212}
                sizes="18vw"
                fetchPriority="low"
                className="h-50 max-[920px]:h-30 max-[520px]:h-30 object-cover rounded-2xl"
                style={{ x: leftXOne, y: topY }}
            />

            <MotionImage
                src="/spitzs/dmitrii-shirnin-GXNxf2jw_Rg-unsplash.jpg"
                alt=""
                width={4160}
                height={6240}
                sizes="18vw"
                fetchPriority="low"
                className="h-40 max-[520px]:h-20 object-cover rounded-2xl"
                style={{ x: leftXTwo, y: bottomY }}
            />
        </div>
    )
}
