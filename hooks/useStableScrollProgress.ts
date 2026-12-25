"use client";

import { useSyncExternalStore, type RefObject } from "react";
import { useScroll } from "framer-motion";
import { useScrollContainer } from "./useScrollContainer";

type Options = {
    target: RefObject<HTMLElement | null>;
    offset?: ["start start", "end end"] | ["start end", "end 10%"];
};

// Share one measurement across all scroll-linked sections on the page.
const listeners = new Set<() => void>();
let width = 0;
let height: number | null = null;

function measureViewport() {
    width = window.innerWidth;
    let nextHeight: number | null = null;

    if (width < 850) {
        // Motion resolves vh against clientHeight. Measure CSS svh directly instead.
        const probe = document.createElement("div");
        probe.style.cssText = "position:fixed;inset:0 auto auto 0;width:0;height:100svh;visibility:hidden";
        document.body.appendChild(probe);
        nextHeight = probe.getBoundingClientRect().height || document.documentElement.clientHeight;
        probe.remove();
    }

    if (nextHeight === height) return;
    height = nextHeight;
    listeners.forEach(notify => notify());
}

function onResize() {
    // Browser toolbars can resize the visible area without changing the layout width.
    if (window.innerWidth !== width) measureViewport();
}

function subscribe(notify: () => void) {
    listeners.add(notify);
    if (listeners.size === 1) {
        measureViewport();
        window.addEventListener("resize", onResize);
        window.screen.orientation?.addEventListener("change", measureViewport);
    }

    return () => {
        listeners.delete(notify);
        if (listeners.size) return;
        window.removeEventListener("resize", onResize);
        window.screen.orientation?.removeEventListener("change", measureViewport);
        height = null;
    };
}

const getHeight = () => height;
const getServerHeight = () => null;

export function useStableScrollProgress({
    target,
    offset = ["start start", "end end"],
}: Options) {
    const container = useScrollContainer();
    const viewport = useSyncExternalStore(subscribe, getHeight, getServerHeight);
    const { scrollYProgress } = useScroll({
        container,
        target,
        offset: viewport === null
            ? offset
            : offset[0] === "start start"
                ? ["start start", `end ${viewport}px`]
                : [`start ${viewport}px`, `end ${viewport / 10}px`],
    });

    return scrollYProgress;
}
