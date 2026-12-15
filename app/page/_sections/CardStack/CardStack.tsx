"use client";

import { CSSProperties, useRef } from "react";
import s from "./style.module.scss";
import { cards } from './libs';
import { useScroll, useSpring } from "framer-motion";
import Card from "./Card/Card";
import { cn } from "@/helpers";
import { boldonse } from "@/fonts/fonts";

export const CardStack = ()=> {
    const tunnelRef = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({
        target: tunnelRef,
        offset: ["start start", "end end"]
    });
    const progress = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 30,
        mass: 0.3
    });
    const stackLen = cards.length;

    return (
        <section
            className={s.tunnel}
            ref={tunnelRef}
            style={{ "--cards": stackLen } as CSSProperties}
        >
            <div className={s.titleStartContainer}>
                <div className={s.titleWrapper}>
                    <h2 className={cn(
                        s.title,
                        boldonse.className
                    )}>
                        Nos Spitzs Allemands
                    </h2>
                </div>
            </div>

            {cards.map((card, idx)=> 
                <div
                    key={card.img}
                    className={s.stage}
                >
                    <Card 
                        card={card}
                        order={idx}
                        cardLen={stackLen}
                        progress={progress}
                    />
                </div>
            )}
        </section>
    )
}
