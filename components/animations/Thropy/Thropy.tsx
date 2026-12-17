"use client";

import { useRef } from "react";
import Image from "next/image";
import { useInView, useReducedMotion } from "framer-motion";
import s from "./style.module.scss";

export const Thropy = () => {
    const ref = useRef<HTMLImageElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.35 });
    const reducedMotion = useReducedMotion();
    const canAnimate = inView && !reducedMotion;

    return (
        <Image
            ref={ref}
            className={s.trophy}
            src={canAnimate ? "/trophy-spin.webp" : "/trophy.webp"}
            onPointerEnter={({ currentTarget, pointerType }) => {
                if (!canAnimate || pointerType === "touch") return;

                // Reassigning the same URL restarts the cached animated WebP.
                currentTarget.src = currentTarget.src;
            }}
            width={300}
            height={300}
            alt=""
            unoptimized
        />
    );
};
