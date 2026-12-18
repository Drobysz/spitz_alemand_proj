"use client";

import { useTransform, motion, useSpring } from "framer-motion";
import { useRef } from "react";
import s from "./style.module.scss";
import {
    LeftImages,
    RightImages,
    VideoPlayer,
    HeroOverlays,
} from "./_components";
import { useStableScrollProgress, useWindowWidth } from "@/hooks";
import {
    getFrameWidthValue
} from "./helpers";

export const Hero = ()=> {
    const viewportWidth = useWindowWidth() as number;
    const tunnelRef = useRef<HTMLDivElement | null>(null);
    const scrollYProgress = useStableScrollProgress({ target: tunnelRef });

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
        ["100%", getFrameWidthValue(viewportWidth)]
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
