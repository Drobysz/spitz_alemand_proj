"use client";

import s from "./style.module.scss";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import {
    transition,
    variants
} from "./framer-values";

export const LeftGallery = ({
    images
}: {
    images: string[];
})=> {
    return (
        <section
            className={s.left_section}
        >
            <ul className={s.gallery_list}>
                <AnimatePresence
                    initial={false}
                    mode="popLayout"
                >
                    {images.map(img => 
                        <motion.li
                            key={img}
                            layout="position"
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            variants={variants}
                            transition={transition}
                            className="h-55 w-40"
                        >
                            <Image
                                className="object-cover w-full h-full"
                                src={img}
                                width={300}
                                height={300}
                                alt={""}
                            />
                        </motion.li>
                    )}
                </AnimatePresence>
            </ul>

            <div 
                className={s.side_shadow_left}
            />
        </section>
    )
}
