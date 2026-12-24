"use client";

import { cn } from "@/helpers"
import { ArrowLeft, ArrowRight } from "lucide-react"
import s from "./style.module.scss";
import { boldonse } from "@/fonts/fonts";
import { Dispatch, SetStateAction } from "react";
import { Direction } from "../../GalleryFrame.props";

export const InfoBar = ({
    name,
    birthDate,
    currentIndex,
    lastIndex,
    setActiveIndex,
    setDirection,
}: {
    name: string;
    birthDate: string;
    currentIndex: number;
    lastIndex: number;
    setActiveIndex: Dispatch<SetStateAction<number>>;
    setDirection: Dispatch<SetStateAction<Direction>>;
})=> {
    const handleLeftClick = ()=> {
        setActiveIndex(Math.max(0, currentIndex - 1))
        setDirection(-1);
    };

    const handleRightClick = ()=> {
        setActiveIndex(Math.min(lastIndex, currentIndex + 1))
        setDirection(1);
    };

    return (
        <div className={s.card_info_container}>
            <button 
                className={cn(
                    s.arrow_wrap,
                    s.arrow_wrap__left
                )}

                onClick={handleLeftClick}
            >
                <div>
                    <ArrowLeft />
                </div>
            </button>

            <div>
                <h2 className={cn(
                    s.card_info_container__title,
                    boldonse.className
                )}>
                    {name}
                </h2>
                <span className={cn(
                    s.card_info_container__date,
                )}>
                    {birthDate}
                </span>
            </div>

            <button 
                className={cn(
                    s.arrow_wrap,
                    s.arrow_wrap__right
                )}

                onClick={handleRightClick}
            >
                <div>
                    <ArrowRight />
                </div>
            </button>
        </div>
    )
}
