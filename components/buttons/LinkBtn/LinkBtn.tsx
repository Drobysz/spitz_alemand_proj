import { ComponentProps } from "react"
import s from "./style.module.scss";
import { cn } from "@/helpers";
import { raleway_regular } from "@/fonts/fonts";
import Link from "next/link";

type LinkBtnProps = ComponentProps<typeof Link>;

export const LinkBtn = ({
    className,
    children,
    ...props
}: LinkBtnProps)=> {
    return (
        <Link
            {...props}
            className={cn(
                className,
                s.default_btn,
                raleway_regular.className
            )}
        >
            {children}
        </Link>
    )
}
