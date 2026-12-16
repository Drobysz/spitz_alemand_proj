"use client";

import { useRef } from "react";
import s from "./style.module.scss";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import {
    Title,
    BottomBar,
} from "./_components";
import { cn } from "@/helpers";
import { useWindowWidth } from "@/hooks";

export const Contact = ({
    className
}: {
    className?: string;
})=> {
    const isMobile = !(useWindowWidth(750) as boolean);
    const fixedProgress = useMotionValue(1);

    const tunnelRef = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({
        target: tunnelRef,
        offset: ['start start', 'end end']
    });

    const initialClipPathValue = "inset(10.33% 33.33% 10.33% 33.33% round 24px)";
    const finalClipPathValue = "inset(0% 0% 0% 0% round 24px)";

    const progress = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 30,
        mass: 0.3
    });

    const clipPath = useTransform(
        progress, 
        [0, 0.75], 
        [
            isMobile ? finalClipPathValue : initialClipPathValue,
            finalClipPathValue,
        ]
    );

    return (
        <section
            className={cn(
                className,
                s.tunnel
            )}
            ref={tunnelRef}
        >
            <motion.div 
                className={s.cabin}
                style={{ clipPath }}
            >
                <Image
                    className={s.cabin__poster}
                    src="/makeItYours.jpg"
                    fill
                    sizes="100vw"
                    alt=""
                />
                <Title 
                    progress={isMobile ? fixedProgress : progress}
                />
                <BottomBar 
                    progress={isMobile ? fixedProgress : progress}
                />
            </motion.div>
        </section>
    )
}