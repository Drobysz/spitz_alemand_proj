"use client";

import { UnderlinedLink } from "@/components/animations/UnderlinedLink/UnderlinedLink";
import s from "./style.module.scss";
import { ReactNode } from "react";
import { cn } from "@/helpers";
import { raleway_regular } from "@/fonts/fonts";


export const NavElement = ({
    children,
    href
}: {
    children: ReactNode,
    href: string;
})=> {
    return (
        <UnderlinedLink
            href={href}
            colorLine="primary"
            className={cn(
                s.nav_el,
                raleway_regular.className
            )}
        >
            {children}
        </UnderlinedLink>
    )
}
