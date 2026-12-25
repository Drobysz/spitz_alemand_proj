"use client";

import { useLayoutEffect, useRef } from "react";
import { useWindowWidth } from "./useWindowWidth";

export const useScrollContainer = () => {
    const containerRef = useRef<HTMLElement | null>(null);
    const isDesktop = useWindowWidth(850);

    useLayoutEffect(() => {
        containerRef.current =
            document.querySelector<HTMLElement>(
                "[data-scroll-container]"
            );
    }, []);

    return isDesktop ? undefined : containerRef;
};
