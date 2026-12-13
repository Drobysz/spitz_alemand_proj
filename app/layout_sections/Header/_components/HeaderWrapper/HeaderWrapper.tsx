"use client";

import { ReactNode, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/helpers";
import { useWindowWidth } from "@/hooks";
import s from "./style.module.scss";

type Direction = "down" | "up";

export const HeaderWrapper = ({
    className,
    children,
}: {
    className: string;
    children: ReactNode;
})=> {
    const { scrollY } = useScroll();
    const [narrowed, setNarrowed] = useState(false);
    const [direction, setDirection] = useState<Direction>("up");
    const isDesktop = useWindowWidth(660) as boolean;

    useMotionValueEvent(scrollY, "change", (current)=> {
        if (current > 100) {
            setNarrowed(true);
        } else {
            setNarrowed(false);
        };

        const diff = current - (scrollY.getPrevious() ?? 0);
        setDirection(diff > 30 ? "down" : "up");
    });

    return (
        <motion.header
            className={cn(
                className,
                (narrowed || !isDesktop) && "bg-gray-900/90"
            )}
            animate={{
                backdropFilter: (narrowed || !isDesktop) ? "blur(10px)" : "none",
                backgroundColor: narrowed ? "#e6e5e5" : "white",
                
                width: (narrowed && isDesktop) ? "70%" : "100%",
                justifyContent: "space-between",
                y: direction === "up" ? "0%" : "100%",
            }}
            transition={{
                type: "spring",
                stiffness: 200,
                damping: 50,
            }}
        >
            {children}
        </motion.header>
    )
}
