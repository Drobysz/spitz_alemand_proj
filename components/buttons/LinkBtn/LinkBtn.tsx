import { ComponentProps } from "react"
import s from "./style.module.scss";
import { cn } from "@/helpers";
import { raleway_regular } from "@/fonts/fonts";
import Link from "next/link";

type LinkBtnProps = ComponentProps<typeof Link> & {
    size?: "sm" | "md" | "lg";
    color?: "light" | "dark";
};

export const LinkBtn = ({
    className,
    children,
    size="md",
    color="dark",
    ...props
}: LinkBtnProps)=> {
    return (
        <Link
            {...props}
            className={cn(
                className,
                s.default_btn,
                raleway_regular.className, {
                    ["text-lg px-8 py-4"]: size === "lg",
                    ["text-sm px-5 py-3"]: size === "md",
                    ["text-xs px-3.5 py-2.5"]: size === "sm",

                    ["bg-zinc-700"]: color === "dark",
                    ["bg-gray-500/30"]: color === "light",
                },
            )}>
            {children}
        </Link>
    )
}
