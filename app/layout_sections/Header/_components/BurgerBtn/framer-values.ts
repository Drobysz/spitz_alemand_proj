import { Transition, Variants } from "framer-motion";

export const variants: Variants = {
    initialOne: {
        y: -4,
        rotate: 0,
        scaleX: 1,
    },

    initialTwo: {
        y: 3,
        rotate: 0,
        scaleX: 1,
    },

    animateOne: {
        y: -1,
        rotate: 35,
        scaleX: 0.8,
    },

    animateTwo: {
        y: -1,
        rotate: -35,
        scaleX: 0.8,
    },
};

export const transition: Transition = {
    type: "spring",
    stiffness: 200,
    damping: 50,
};
