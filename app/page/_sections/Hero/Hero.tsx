"use client";

import { useScroll, useTransform, motion, useSpring } from "framer-motion";
import { useRef } from "react";
import s from "./style.module.scss";
import {
    LeftImages,
    RightImages,
    VideoPlayer,
    HeroOverlays,
} from "./_components";
import { useWindowWidth } from "@/hooks";

export const Hero = ()=> {
    const isDesktop = useWindowWidth(920) as boolean;
    const tunnelRef = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({
        target: tunnelRef,
        offset: ['start start', 'end end']
    });

    const progress = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 30,
        mass: 0.3
    });

    const videoWidth = useTransform(
        progress, 
        [0, 0.85], 
        ["100%", "25%"]
    );

    const videoHeight = useTransform(
        progress, 
        [0, 1], 
        ["100%", isDesktop ? "70%" : "45%"]
    );

    return (
        <section
            className={s.tunnel}
            ref={tunnelRef}
        >
            <motion.div className={s.cabin}>
                <LeftImages 
                    progress={progress}
                />
                <motion.div
                    className={s.video_container}
                    style={{ 
                        width: videoWidth,
                        height: videoHeight
                    }}
                >
                    <VideoPlayer />
                    <HeroOverlays 
                        progress={progress}
                    />
                </motion.div>
                <RightImages 
                    progress={progress}
                />
            </motion.div>
        </section>
    )
}
