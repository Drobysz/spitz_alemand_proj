import { Transition, Variants } from "framer-motion";

export const transition: Transition = {
    duration: 0.65,
    ease: [0.76, 0, 0.24, 1] as const,
};

export const variants: Variants = {
    initial: {
        x: "-120%",
        opacity: 0.5,
    },
    
    animate: {
        x: 0,
        opacity: 0.5,
    },

    exit:{
        x: "-120%",
        opacity: 0.5,
    }
};
