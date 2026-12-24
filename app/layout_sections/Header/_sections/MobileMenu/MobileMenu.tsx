"use client";

import { 
    MAIN_PAGES, 
    OTHER_PAGES,
    LOWER_BAR_LINKS,
    ARTICLES,
} from "../../libs";
import s from "./style.module.scss";
import { NavElement } from "../../_components";
import { motion } from "framer-motion"; 
import { cn } from "@/helpers";
import { Dispatch, SetStateAction } from "react";
import { UnderlinedLink } from "@/components/animations/UnderlinedLink/UnderlinedLink";
import { boldonse } from "@/fonts/fonts";
import { ViewReveal } from "@/components/animations/ViewReveal/ViewReveal";
import Image from "next/image";
import Link from "next/link";
import { SplitByRowsText } from "@/components/animations/Texts/SplitByRowsText/SplitByRowsText";
import { RaisingText } from "@/components/animations/Texts/RaisingText/RaisingText";

export const MobileMenu = ({
    setOpen
}: {
    setOpen: Dispatch<SetStateAction<boolean>>;
})=> {
    const pages = [...MAIN_PAGES, ...OTHER_PAGES];
    const handleClick = ()=> {
        setOpen(false);
    }

    return (
        <motion.nav 
            className={s.mobile_nav_wrapper}
            initial={{
                clipPath: "inset(0% 0% 100% 0%)"
            }}
            animate={{
                clipPath: "inset(0% 0% 0% 0%)"
            }}
            exit={{
                clipPath: "inset(0% 0% 100% 0%)"
            }}
            transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
            }}
        >
            <div
                className={s.mobile_nav}
                onClick={handleClick}
            >
                <ul 
                    className={s.upper_nav_bar}
                >
                    {pages.map(({href, label}, idx)=>
                        <NavElement
                            key={href}
                            href={href}
                            className={cn(
                                s.mobile_nav_el,
                                boldonse.className,
                                idx === 0 && "border-t-0!"
                            )}
                        >
                            <SplitByRowsText
                                tag="span"
                                once={true}
                            >
                                {label}
                            </SplitByRowsText>
                        </NavElement>
                    )}
                </ul>

                <div className="flex flex-col gap-4">
                    <ul
                        className={s.lower_nav_bar}
                    >
                        {LOWER_BAR_LINKS.map(({ href, label, blank })=>
                            <UnderlinedLink
                                key={href}
                                href={href}
                                blank={blank}
                                colorLine="dark"
                            >
                                <RaisingText
                                    className="gap-1"
                                    as="span"
                                    once={true}
                                >
                                    {label}
                                </RaisingText>
                            </UnderlinedLink>
                        )}
                    </ul>

                    <div
                        className={s.article_list}
                    >
                        {ARTICLES.map(article =>
                            <Link
                                key={article.href}
                                href={article.href}
                                target="_blank"
                            >
                                <ViewReveal
                                    className={s.article_frame}
                                    animationType="disclosure"
                                    once={false}
                                >
                                    <Image
                                        className="object-cover h-full w-full"

                                        src={article.img}
                                        alt={article.label}

                                        width={400}
                                        height={100}
                                    />

                                    <span
                                        className={s.article_frame__title}
                                    >
                                        {article.label}
                                    </span>

                                    <div 
                                        className={s.article_frame__bottom_shadow}
                                    />
                                </ViewReveal>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </motion.nav>
    )
}
