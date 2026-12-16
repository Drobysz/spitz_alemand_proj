"use client";

import { ReactNode, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/helpers";
import { useWindowWidth } from "@/hooks";

type Direction = "down" | "up";

export const HeaderWrapper = ({
    className,
    open,
    children,
}: {
    className: string;
    open: boolean;
    children: ReactNode;
})=> {
    const { scrollY } = useScroll();
    const scrollDistance = useRef(0);
    const [narrowed, setNarrowed] = useState(false);
    const [direction, setDirection] = useState<Direction>("up");
    const isDesktop = useWindowWidth(660) as boolean;

    useMotionValueEvent(scrollY, "change", (current)=> {
        if (current > 100) {
            setNarrowed(true);
        } else {
            setNarrowed(false);
        };

        const previous = scrollY.getPrevious() ?? current;
        const diff = current - previous;

        if (current <= 100) {
            setDirection("up");
            scrollDistance.current = 0;
            return;
        }
        
        if (diff == 0 || open) return;

        if (Math.sign(diff) !== Math.sign(scrollDistance.current)) {
            scrollDistance.current = 0;
        }

        scrollDistance.current += diff;

        if (scrollDistance.current >= 30) {
            setDirection("down");
            scrollDistance.current = 0;
        } else if (scrollDistance.current <= -15) {
            setDirection("up");
            scrollDistance.current = 0;
        }
    });

    return (
        <AnimatePresence
            initial={false}
            mode="wait"
        >
            <motion.header
                className={cn(
                    className,
                    (narrowed || !isDesktop) ? "bg-gray-300/50" : "bg-white"
                )}
                animate={{
                    backdropFilter: (narrowed || !isDesktop) ? "blur(15px)" : "none",
                    
                    width: (narrowed && isDesktop) ? "70%" : "100%",
                    justifyContent: "space-between",
                    y: direction === "up" ? "0%" : "-150%",
                }}
                transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 50,
                }}
            >
                {children}
            </motion.header>
        </AnimatePresence>
    )
}
