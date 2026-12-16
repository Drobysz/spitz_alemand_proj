import { DetailedHTMLProps, HTMLAttributes } from "react";

export interface BurgerBtnProps extends
DetailedHTMLProps<HTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
    open: boolean;
    className?: string;
}