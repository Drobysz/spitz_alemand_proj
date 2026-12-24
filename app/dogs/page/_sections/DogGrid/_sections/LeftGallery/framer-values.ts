export const transition = {
    duration: 0.65,
    ease: [0.76, 0, 0.24, 1] as const,
};

export const variants = {
    initial: {
        x: "120%",
        opacity: 1,
    },
    
    animate: {
        x: 0,
        opacity: 0.8,
    },

    exit:{
        x: "120%",
        opacity: 1,
    }
};
