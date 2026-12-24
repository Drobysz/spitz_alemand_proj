"use client";

import Link from "next/link"
import { Dispatch, MouseEvent, ReactNode, SetStateAction, useEffect, useRef } from "react";
import { CursorPosition } from "../../types";

export const FilterOption = ({
    href,
    isActive,
    children,
    className,
    setPosition,
    setPositionClicked
}: {
    href: string;
    children: ReactNode;
    className?: string;
    isActive: boolean;
    setPosition: Dispatch<SetStateAction<CursorPosition>>;
    setPositionClicked: Dispatch<SetStateAction<CursorPosition>>;
})=> {
    const ref = useRef<HTMLAnchorElement | null>(null);

    const updatePosition = (
        action: "hover" | "click",
    )=> {
        if (!ref.current) return;

        const { 
            offsetLeft: left, 
            offsetWidth: width 
        } = ref.current;
        const pos = { left, width };

        switch (action) {
            case "hover":
                setPosition(pos);
                break;
        
            case "click":
                setPositionClicked(pos);
                break;
        };
    };

    useEffect(()=> {
        if (!isActive) return;

        const handleResize = () => {
            updatePosition("hover");
            updatePosition("click");
        };

        window.addEventListener("resize", handleResize);

        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, [isActive]);

    return (
        <Link
            href={href}
            ref={ref}
            className={className}

            onMouseEnter={()=> updatePosition("hover")}
            onClick={()=> updatePosition("click")}
        >
            {children}
        </Link>
    )
}
