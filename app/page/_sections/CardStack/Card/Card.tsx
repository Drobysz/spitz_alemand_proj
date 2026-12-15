"use client";

import { MotionValue, useTransform, motion } from "framer-motion";
import Image from "next/image";
import s from "./style.module.scss";
import { cn } from "@/helpers";
import { boldonse } from "@/fonts/fonts";

type CardProps = {
    title: string;
    img: string;
}

const Card = ({
    order,
    progress,
    cardLen,
    card,
}: {
    order: number;
    progress: MotionValue<number>;
    cardLen: number;
    card: CardProps;
})=> {
    const rangeProgress = [order * 0.15, 1];
    const rangeScale = [1, 1 - ((cardLen - order) * 0.15)];
    const scale = useTransform(
        progress,
        rangeProgress,
        rangeScale
    );

    return (
        <motion.article
            className={s.card}
            style={{
                scale: scale,
            }}
        >
            <Image
                src={`/spitzs/${card.img}`}
                className={s.card__poster}
                fill
                sizes="(max-width: 624px) 100vw, 600px"
                alt=""
            />

            <p className={cn(
                boldonse.className,
                s.card__title
            )}>
                {card.title}
            </p>
        </motion.article>
    )
}

export default Card;
