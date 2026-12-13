"use client";

import { MotionValue, motion, useTransform } from "framer-motion"
import s from "./style.module.scss";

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
            <motion.img
                src="/spitzs/elizabeth-smirnova-T3yAK_PKqe4-unsplash.jpg"
                style={{ x: leftXOne, y: topY }}
                className="h-40 max-w-80 object-cover rounded-2xl"
                alt=""
            />

            <motion.img
                src="/spitzs/k8-zvDQasPCHvg-unsplash.jpg"
                style={{ x: leftXTwo, y: bottomY }}
                className="h-80 object-cover rounded-2xl"
                alt=""
            />
        </div>
    )
}
