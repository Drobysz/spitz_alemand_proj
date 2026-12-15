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
                    href="/wa.me/0663620395"
                >
                    <h3 className={s.bottomBar__title}>
                        Parler avec Elena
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
                                className="text-white"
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
                    href="/puppies"
                >
                    <h3 className={s.bottomBar__title}>
                        Familiarisez-vous avec nos chiots
                    </h3>

                    <div className="flex justify-between items-center pb-2">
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
                                className="text-white"
                            />
                        </span>
                    </div>
                </Link>
            </div>
        </motion.article>
    )
}
