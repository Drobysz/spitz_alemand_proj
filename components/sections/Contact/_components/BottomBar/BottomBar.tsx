"use client";

import { cn } from "@/helpers";
import s from "./style.module.scss";
import { motion, MotionValue, useTransform } from "framer-motion";
import { ArrowBigRight } from "lucide-react";
import { boldonse } from "@/fonts/fonts";
import Link from "next/link";

export const BottomBar = ({
    progress
}: {
    progress: MotionValue<number>;
})=> {
    const y = useTransform(
        progress,
        [0, 0.85],
        ["100%", "0%"]
    )

    return (
        <motion.article
            className={s.bottomBar}
            style={{ y }}
        >
            <div className={s.bottomBar__inner_content}>
                <Link
                    className={s.bottomBar__inner_container}
                    href="https://wa.me/33641005330"
                    target="_blank"
                >
                    <h3 className={s.bottomBar__title}>
                        Contacter l’élevage
                    </h3>

                    <div className="flex justify-between items-center">
                        <p className={cn(
                            boldonse.className,
                            s.bottomBar__paragragh
                        )}>
                            Obtenez des réponses à vos questions
                        </p>

                        <span
                            className={s.bottomBar__arrow_wrapper}
                        >
                            <ArrowBigRight 
                                className={s.bottomBar__arrow}
                            />
                        </span>
                    </div>
                </Link>

                <Link
                    className={cn(
                        s.bottomBar__inner_container,
                        s.bottomBar__accented_container,
                        "bg-brand"
                    )}
                    href="/dogs?category=Chiots"
                >
                    <h3 className={s.bottomBar__title}>
                        Découvrir nos chiots
                    </h3>

                    <div className="flex justify-between items-center pb-2 max-[640px]:pb-0">
                        <p className={cn(
                            boldonse.className,
                            s.bottomBar__paragragh
                        )}>
                            Découvrez notre grande famille.
                        </p>

                        <span
                            className={s.bottomBar__arrow_wrapper}
                        >
                            <ArrowBigRight 
                                className={s.bottomBar__arrow}
                            />
                        </span>
                    </div>
                </Link>
            </div>
        </motion.article>
    )
}
