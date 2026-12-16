"use client";

import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { useContext } from "react";
import cn from 'classnames';
import { GlobalContext } from "@/app/global_context/global.context";
import { useWindowWidth } from "@/hooks";

interface BWInterface 
extends DetailedHTMLProps<
    HTMLAttributes<HTMLDivElement>, 
    HTMLDivElement
>{
    children: ReactNode
}

export const BlurWrapper = ({
    children, 
    className, 
    ...props
}: BWInterface)=> {
    const { isMenuWindowOpen } = useContext(GlobalContext);
    const isDesktop = useWindowWidth(900) as boolean;

    return (
        <div 
            {...props}
            className={cn(className, { 
                [
                    'pointer-events-none blur-sm'
                ]: isMenuWindowOpen && !isDesktop
            })}
        >
            {children}
        </div>
    );
};
