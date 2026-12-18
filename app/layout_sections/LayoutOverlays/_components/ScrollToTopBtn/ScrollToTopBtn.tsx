"use client";

import { useContext, useState } from 'react';
import s from './styles.module.scss';
import { ChevronUp } from "lucide-react";
import { SmoothScrollContext } from '@/app/smooth_scroll_context/SmoothScroll';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { cn } from '@/helpers';

export const ScrollToTopBtn = () => {
    const { scrollToTop } = useContext(SmoothScrollContext);
    const [isVisible, setIsVisible] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 100) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    });

    return (
        <button
            type="button"
            aria-label="Retour en haut de page"
            disabled={!isVisible}
            className={cn(
                s.scrollTopBtn,
                !isVisible && "opacity-0 pointer-events-none"
            )}
            onClick={scrollToTop}
        >
            <ChevronUp 
                className="text-white"
            />
        </button>
    )
}
