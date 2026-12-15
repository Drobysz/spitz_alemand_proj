"use client";

import { cn } from "@/helpers";
import { motion } from "framer-motion";
import s from "./style.module.scss";
import { useState } from "react";

export const RaisingText = ({
    as="p",
    className,
    once=true,
    viewportAmount = 0.3,
    children
}: {
    as?: "p" | "div" | "span" | "li" | "h1" | "h2" | "h3";
    className?: string;
    once?: boolean;
    viewportAmount?: number;
    children: string;
})=> {
    const [visible, setVisible] = useState(false);
    const Component = motion[as];
    const words = children.split(" ");
    const animationState = visible ? s.animate : s.initial

    return (
        <Component
            className={cn(
                className,
                s.words_bar,
            )}
            onViewportEnter={() => setVisible(true)}
            viewport={{
                once: once,
                amount: viewportAmount,
            }}
        >
            <span className="sr-only">{children}</span>
            {words.map((w, idx) => 
                <span
                    aria-hidden="true"
                    key={idx}
                    className="overflow-hidden inline-block"
                >
                    <span
                        className={cn(
                            s.word,
                            animationState
                        )}
                    >
                        {w}
                    </span>
                </span>
            )}
        </Component>
    )
}
