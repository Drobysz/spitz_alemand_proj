"use client";

import { MotionValue, motion, useTransform } from "framer-motion"
import Image from "next/image";
import s from "./style.module.scss";

const MotionImage = motion.create(Image);

export const RightImages = ({
    progress
}: {
    progress: MotionValue<number>
})=> {
    const leftXOne = useTransform(
        progress, [0.1, 0.85], ["500%", "105%"]
    );

    const leftXTwo = useTransform(
        progress, [0.1, 0.85], ["380%", "105%"]
    );

    const topY = useTransform(
        progress, [0.1, 0.85], ["-80%", "0%"]
    );

    const bottomY = useTransform(
        progress, [0.1, 0.85], ["20%", "0%"]
    );


    return (
        <div
            className={s.right_images_container}
        >
            <MotionImage
                src="/spitzs/elizabeth-smirnova-T3yAK_PKqe4-unsplash.jpg"
                alt=""
                width={3808}
                height={5712}
                sizes="24vw"
                fetchPriority="low"
                style={{ x: leftXOne, y: topY }}
                className="h-40 max-[920px]:h-33 max-[520px]:h-20 object-cover rounded-2xl"
            />

            <MotionImage
                src="/spitzs/k8-zvDQasPCHvg-unsplash.jpg"
                alt=""
                width={3306}
                height={4959}
                sizes="24vw"
                fetchPriority="low"
                style={{ x: leftXTwo, y: bottomY }}
                className="h-80 max-[920px]:h-50 max-[520px]:h-25 object-cover rounded-2xl"
            />
        </div>
    )
}
