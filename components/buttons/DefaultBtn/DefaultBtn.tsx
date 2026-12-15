import { DetailedHTMLProps, HTMLAttributes } from "react"
import s from "./style.module.scss";
import { cn } from "@/helpers";
import { raleway_regular } from "@/fonts/fonts";

interface DefaultBtnProps extends DetailedHTMLProps<HTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
    className?: string;
};

export const DefaultBtn = ({
    className,
    ...props
}: DefaultBtnProps)=> {
    return (
        <button
            {...props}
            className={cn(
                className,
                s.default_btn,
                raleway_regular.className
            )}
        >

        </button>
    )
}