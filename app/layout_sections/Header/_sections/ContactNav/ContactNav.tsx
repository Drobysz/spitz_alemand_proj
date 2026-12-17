"use client";

import { useWindowWidth } from "@/hooks";
import { NavElement } from "../../_components";
import { OTHER_PAGES } from "../../libs";

export const ContactNav = ({
    className
}: {
    className?: string;
})=> {
    const isDesktop = useWindowWidth(900) as boolean;
    const pages = isDesktop 
        ? OTHER_PAGES 
        : [OTHER_PAGES[1]];

    return (
        <nav
            className={className}
            aria-label="Informations"
        >
            <ul className="flex gap-8">
                {pages.map(({href, label})=> 
                    <NavElement
                        key={href}
                        href={href}
                    >
                        {label}
                    </NavElement>
                )}   
            </ul>
        </nav>
    )
}
