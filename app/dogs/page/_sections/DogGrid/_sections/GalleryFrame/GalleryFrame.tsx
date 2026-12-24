"use client";

import { AnimatePresence, motion } from "framer-motion"
import { GalleryFrameProps } from "./GalleryFrame.props"
import { cn } from "@/helpers"
import Image, { getImageProps } from "next/image"
import { TRANSITION } from "./framer-values"
import s from "./style.module.scss";
import { InfoBar } from "./_components/InfoBar/InfoBar";
import Link from "next/link"
import { preload } from "react-dom";

export const GalleryFrame = ({
    dog,
    images,
    alts,
    activeIndex,
    direction,
    children,
    lastIndex,
    className,
    setActiveIndex,
    setDirection,
}: GalleryFrameProps)=> {
    images.forEach((src, index) => {
        if (index === activeIndex) return;

        const { props } = getImageProps({
            src,
            alt: "",
            fill: true,
            sizes: "(max-width: 624px) 100vw, 600px",
            loading: "eager",
        });

        preload(props.src, {
            as: "image",
            imageSrcSet: props.srcSet,
            imageSizes: props.sizes,
            fetchPriority: "low",
        });
    });

    const swipingVariants = {
        "initial": (direction: number)=> ({
            clipPath: direction > 0
                ? "inset(0% 0% 0% 100%)"
                : "inset(0% 100% 0% 0%)"
        }),
        "animate": {
            clipPath: "inset(0% 0% 0% 0%)"
        },
        "exit": (direction: number)=> ({
            clipPath: direction > 0
                ? "inset(0% 100% 0% 0%)"
                : "inset(0% 0% 0% 100%)"
        }),
    };

    const shiftingVariants = {
        "initial": (direction: number)=> ({
            x: direction > 0
                ? "20%"
                : "-20%"
        }),
        "animate": {
            x: "0%"
        },
        "exit": (direction: number)=> ({
            x: direction > 0
                ? "-20%"
                : "20%"
        }),
    };

    return (
        <section className={s.gallery_section}>
            <Link
                className={cn(className, s.gallery_frame)}
                href={`/dogs/${dog.id}`}
            >
                <AnimatePresence
                    initial={false}
                    custom={direction}
                >
                    <motion.div
                        className="absolute inset-0 overflow-hidden"
                        key={activeIndex}
                        custom={direction}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        variants={swipingVariants}
                        transition={TRANSITION}
                    >
                        <motion.div
                            className="relative w-full h-full"
                            custom={direction}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            variants={shiftingVariants}
                            transition={TRANSITION}
                        >
                            <Image
                                src={images[activeIndex]}
                                fill
                                sizes="(max-width: 624px) 100vw, 600px"
                                className="object-cover"
                                loading="eager"
                                alt={alts?.[activeIndex] ?? ""}
                            />
                        </motion.div>
                    </motion.div>
                </AnimatePresence>
                {children}
            </Link>

            <InfoBar 
                name={dog.name}
                birthDate={dog.birthDate}
                currentIndex={activeIndex}
                lastIndex={lastIndex}
                setActiveIndex={setActiveIndex}
                setDirection={setDirection}
            />
        </section>
    )
}
