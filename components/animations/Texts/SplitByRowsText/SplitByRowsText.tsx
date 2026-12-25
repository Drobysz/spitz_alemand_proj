"use client";

import { Tag } from "../types";
import { useLayoutEffect, useRef } from "react";
import { animate, motion, stagger } from "framer-motion";
import SplitType from "split-type";

export const SplitByRowsText = ({
    tag,
    children,
    className,
}: {
    tag: Tag;
    children: string;
    className?: string;
})=> {
    const motionTags = {
        h1: motion.h1,
        h2: motion.h2,
        h3: motion.h3,
        h4: motion.h4,
        h5: motion.h5,
        h6: motion.h6,
        p: motion.p,
        span: motion.span,
    } as const;

    const MotionTag = motionTags[tag];
    const parentRef = useRef<HTMLSpanElement | null>(null);

    useLayoutEffect(()=> {
        if (!parentRef.current) return;
        const element = parentRef.current;

        let split: SplitType | null = null;
        let frameId: number | null = null;
        let prevWidth = element.getBoundingClientRect().width;

        const rebuild = ()=> {
            split?.revert()
            split = new SplitType(element, {
                types: "lines"
            })
            split.lines?.forEach(line => {
                const wrapper = document.createElement("div");

                wrapper.style.overflow = "hidden";
                line.style.transformOrigin = "left bottom";
                line.style.overflow = "hidden";

                line.parentNode?.insertBefore(wrapper, line);
                wrapper.appendChild(line);
            });
            return split.lines ?? [];
        }

        const lines = rebuild();
        const controls = lines.length ? animate(
            lines,
            {
                transform: [
                    "translateY(100%) rotate(35deg)",
                    "translateY(0%) rotate(0deg)",
                ],
            },
            {
                duration: 0.5,
                delay: stagger(0.12),
                ease: [0.16, 1, 0.3, 1],
            }
        ) : null;

        const observer = new ResizeObserver(([entry]) => {
            const width = entry.contentRect.width;
            if (Math.abs(width - prevWidth) < 1) {
                return;
            }
            prevWidth = width;
            if (frameId !== null) {
                cancelAnimationFrame(frameId);
            }
            frameId = requestAnimationFrame(() => {
                rebuild();
                frameId = null;
            });
        });

        observer.observe(element);

        return ()=> {
            controls?.stop();
            observer.disconnect();
            if (frameId !== null) {
                cancelAnimationFrame(frameId);
            }
            split?.revert();
        }
    }, [children])

    return (
        <MotionTag
            className={className}
        >
            <span
                ref={parentRef}
                className="block"
            >
                {children}
            </span>
        </MotionTag>
    )
}
